import { NextResponse } from "next/server";
import RepairReport from "../../../models/RepairReport";
import connectDB from "../../../lib/mongodb";

export const runtime = "nodejs";

// GET handler - fetch reports
export async function GET() {
  try {
    await connectDB();
    const reports = await RepairReport.find()
      .sort({ createdAt: -1 }) // newest first
      .lean();

    const data = reports.map((r) => ({
      ...r,
      imageUrl: r.image ? `/api/repair-reports/${r._id}/image` : null,
    }));

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Error fetching reports:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// POST handler - create new report
export async function POST(request) {
  try {
    await connectDB();
    const formData = await request.formData();

    const imageFile = formData.get("image");
    const category = formData.get("category");
    const description = formData.get("description");
    const latitude = parseFloat(formData.get("latitude"));
    const longitude = parseFloat(formData.get("longitude"));

    let imageData = null;
    if (imageFile) {
      const bytes = await imageFile.arrayBuffer();
      const buffer = Buffer.from(bytes);

      imageData = {
        data: buffer,
        contentType: imageFile.type,
      };
    }

    const address = `Near ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;

    const reportData = {
      image: imageData,
      category,
      description,
      location: {
        address,
        coordinates: { lat: latitude, lng: longitude },
      },
      priority: category === "streetlight" ? "high" : "medium",
      aiConfidence: 0.85,
    };

    const report = new RepairReport(reportData);
    await report.save();

    return NextResponse.json({
      success: true,
      data: {
        ...report.toObject(),
        imageUrl: report.image
          ? `/api/repair-reports/${report._id}/image`
          : null,
      },
    });
  } catch (error) {
    console.error("Error creating report:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}
