"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sparkles, MapPin } from "lucide-react";
import { toast } from "sonner";

// Dynamically import functional components
const RepairReportForm = dynamic(
  () => import("../../components/RepairReportForm"),
  { ssr: false }
);
const RepairHeatMap = dynamic(() => import("../../components/RepairHeatMap"), {
  ssr: false,
});
const RepairReportsList = dynamic(
  () => import("../../components/RepairReportsList"),
  { ssr: false }
);

export default function RepairDashboard() {
  // page-level state is intentionally minimal: components manage their own form state
  const [dummy, setDummy] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800">
      {/* Header */}
      <header className="sticky top-0 z-100000 border-b border-border bg-white shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-[#E0CFFC] p-2">
              <Sparkles className="h-6 w-6 text-[#7C3AED]" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Neighborhood Repair AI</h1>
              <p className="text-sm text-muted-foreground">
                Community-powered infrastructure monitoring
              </p>
            </div>
          </div>
          <Button variant="outline">
            <MapPin className="mr-2 h-4 w-4" />
            Rochester, NY
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* LEFT COLUMN */}
          <div className="space-y-6">
            {/* Report Form */}
            {/* keep the page-level card styling but let the component render its own content */}
            <Card className="border bg-white p-6">
              <div className="space-y-6">
                <header>
                  <h2 className="text-lg font-semibold">Report an Issue</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    AI will automatically categorize and prioritize your report
                  </p>
                </header>

                <RepairReportForm showTitle={false} bare={true} />
              </div>
            </Card>

            {/* Recent Reports */}
            <Card className="border bg-white p-6">
              <h3 className="mb-4 text-lg font-semibold">Recent Reports</h3>
              <ScrollArea className="h-[400px] pr-4">
                <RepairReportsList showTitle={false} bare={true} />
              </ScrollArea>
            </Card>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            {/* Heatmap */}
            <Card className="border bg-white p-6">
              <header className="mb-4">
                <h2 className="text-lg font-semibold">Priority Heatmap</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Visual representation of reported issues across the
                  neighborhood
                </p>
              </header>
              <div className="h-[600px] rounded-lg overflow-hidden">
                <RepairHeatMap showTitle={false} bare={true} />
              </div>

              {/* Legend */}
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <LegendItem color="#EF4444" label="Sidewalk Issues" />
                <LegendItem color="#FB923C" label="Street Lights" />
                <LegendItem color="#3B82F6" label="Playgrounds" />
                <LegendItem color="#A855F7" label="Other Issues" />
              </div>
            </Card>

            {/* How It Works */}
            <Card className="border bg-[#F5F3FF] p-6">
              <h3 className="mb-3 text-lg font-semibold">How It Works</h3>
              <div className="space-y-4">
                {[
                  "Snap a photo of the infrastructure issue",
                  "AI automatically categorizes and geotags the issue",
                  "Report is sent directly to city council or 311 system",
                  "Issues appear on the heatmap to prioritize repairs",
                ].map((text, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#E0CFFC] text-sm font-semibold text-[#7C3AED]">
                      {i + 1}
                    </div>
                    <p className="text-muted-foreground">{text}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

// small legend helper for color dots
function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="h-3 w-3 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}
