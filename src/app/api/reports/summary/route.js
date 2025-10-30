// src/app/api/reports/summary/route.js
import dbConnect from "@/lib/mongodb";
import { getUserFromAuthHeader } from "@/lib/auth";
import Report from "@/models/Report";

export const runtime = "nodejs";

export async function GET(req) {
  try {
    const user = getUserFromAuthHeader(req);
    if (!user?.id) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
      });
    }

    await dbConnect();

    const reports = await Report.find({ userId: user.id }).lean();

    const litterHotspots = reports
      .filter((r) => r.type === "litter")
      .map((r) => ({
        place: r.place,
        notes: r.notes,
        city: r.city,
        lat: r.lat,
        lng: r.lng,
      }));
    const noiseComplaints = reports
      .filter((r) => r.type === "noise")
      .map((r) => ({
        place: r.place,
        notes: r.notes,
        city: r.city,
        lat: r.lat,
        lng: r.lng,
      }));
    const pollutionNotes = reports
      .filter((r) => r.type === "pollution")
      .map((r) => ({
        place: r.place,
        notes: r.notes,
        city: r.city,
        lat: r.lat,
        lng: r.lng,
      }));

    // Try to infer a default city from the user's reports (fallback empty)
    const city = reports.find((r) => r.city)?.city || "";

    return new Response(
      JSON.stringify({
        city,
        counts: {
          litter: litterHotspots.length,
          noise: noiseComplaints.length,
          pollution: pollutionNotes.length,
        },
        litterHotspots,
        noiseComplaints,
        pollutionNotes,
      }),
      { headers: { "Content-Type": "application/json" }, status: 200 }
    );
  } catch (e) {
    console.error("summary error:", e);
    return new Response(JSON.stringify({ error: "Failed to fetch summary" }), {
      status: 500,
    });
  }
}
