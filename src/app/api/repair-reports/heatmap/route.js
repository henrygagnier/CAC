import { NextResponse } from "next/server";
import RepairReport from "../../../../models/RepairReport";
import connectDB from "../../../../lib/mongodb";

export const runtime = "nodejs";

export async function GET() {
  try {
    await connectDB();

    const heatmapData = await RepairReport.aggregate([
      {
        $match: {
          "location.coordinates.lat": { $exists: true },
          "location.coordinates.lng": { $exists: true },
        },
      },
      {
        $group: {
          _id: {
            lat: { $round: ["$location.coordinates.lat", 2] },
            lng: { $round: ["$location.coordinates.lng", 2] },
          },
          count: { $sum: 1 },
          categories: { $addToSet: "$category" },
          averagePriority: {
            $avg: {
              $switch: {
                branches: [
                  { case: { $eq: ["$priority", "high"] }, then: 3 },
                  { case: { $eq: ["$priority", "medium"] }, then: 2 },
                  { case: { $eq: ["$priority", "low"] }, then: 1 },
                ],
                default: 2,
              },
            },
          },
        },
      },
      {
        $project: {
          coordinates: "$_id",
          count: 1,
          categories: 1,
          heat: "$averagePriority",
          _id: 0,
        },
      },
    ]);

    return NextResponse.json({ success: true, data: heatmapData });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}
