"use client";

import { useState } from "react";
import { PhotoUploadZone } from "@/components/PhotoUploadZone";
import { HeatMap } from "@/components/HeatMap";
import { ReportCard } from "@/components/ReportCard";
import { StatsPanel } from "@/components/StatsPanel";
import { CategorySelector } from "@/components/CategorySelector";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sparkles, Send, MapPin } from "lucide-react";
import { toast } from "sonner";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("sidewalk");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);

  // Mock data for demonstration
  const [reports, setReports] = useState([
    {
      id: "1",
      image:
        "https://images.unsplash.com/photo-1717185691293-4ecd7072b847?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      category: "sidewalk",
      location: "Main St & 5th Ave",
      time: "2 hours ago",
      status: "reviewed",
      priority: "high",
    },
    {
      id: "2",
      image:
        "https://images.unsplash.com/photo-1606171505200-0fd9aacd550c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      category: "streetlight",
      location: "Oak Boulevard #142",
      time: "5 hours ago",
      status: "in-progress",
      priority: "medium",
    },
    {
      id: "3",
      image:
        "https://images.unsplash.com/photo-1671823190356-3436426abb49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      category: "playground",
      location: "Lincoln Park",
      time: "1 day ago",
      status: "resolved",
      priority: "low",
    },
  ]);

  const heatPoints = [
    { x: 0.3, y: 0.4, intensity: 0.8, category: "sidewalk" },
    { x: 0.6, y: 0.3, intensity: 0.6, category: "streetlight" },
    { x: 0.5, y: 0.7, intensity: 0.9, category: "sidewalk" },
    { x: 0.2, y: 0.6, intensity: 0.5, category: "playground" },
    { x: 0.7, y: 0.5, intensity: 0.7, category: "other" },
    { x: 0.4, y: 0.2, intensity: 0.4, category: "streetlight" },
  ];

  const handlePhotoUpload = (file) => {
    setUploadedFile(file);
  };

  const handleSubmit = () => {
    if (!uploadedFile) {
      toast.error("Please upload a photo first");
      return;
    }
    if (!location) {
      toast.error("Please enter a location");
      return;
    }

    // Simulate AI categorization and submission
    const newReport = {
      id: Date.now().toString(),
      image: URL.createObjectURL(uploadedFile),
      category: selectedCategory,
      location,
      time: "Just now",
      status: "pending",
      priority: "medium",
    };

    setReports([newReport, ...reports]);

    toast.success("Report submitted successfully!", {
      description:
        "AI has categorized and geotagged your report. City council will be notified.",
    });

    // Reset form
    setLocation("");
    setDescription("");
    setUploadedFile(null);
  };

  const stats = {
    totalReports: reports.length + 84,
    pendingReports: reports.filter((r) => r.status === "pending").length + 12,
    resolvedReports: reports.filter((r) => r.status === "resolved").length + 56,
    avgResponseTime: "2.3 days",
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-border bg-white sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-[#E0CFFC] p-2 rounded-lg">
                <Sparkles className="w-6 h-6 text-[#7C3AED]" />
              </div>
              <div>
                <h1>Neighborhood Repair AI</h1>
                <p className="text-muted-foreground">
                  Community-powered infrastructure monitoring
                </p>
              </div>
            </div>
            <Button variant="outline">
              <MapPin className="w-4 h-4 mr-2" />
              Rochester, NY
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Stats */}
        <div className="mb-8">
          <StatsPanel {...stats} />
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Report Submission */}
          <div className="space-y-6">
            <Card className="p-6 bg-white border">
              <div className="space-y-6">
                <div>
                  <h2>Report an Issue</h2>
                  <p className="text-muted-foreground mt-1">
                    AI will automatically categorize and prioritize your report
                  </p>
                </div>

                <PhotoUploadZone onPhotoUpload={handlePhotoUpload} />

                <CategorySelector
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                />

                <div className="space-y-3">
                  <label htmlFor="location">Location</label>
                  <Input
                    id="location"
                    placeholder="e.g., Main St & 5th Ave"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="bg-input-background"
                  />
                </div>

                <div className="space-y-3">
                  <label htmlFor="description">Description (Optional)</label>
                  <Textarea
                    id="description"
                    placeholder="Additional details about the issue..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="bg-input-background min-h-24"
                  />
                </div>

                <Button
                  onClick={handleSubmit}
                  className="w-full bg-[#7C3AED] hover:bg-[#6D28D9]"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit to City Council
                </Button>
              </div>
            </Card>

            {/* Recent Reports List */}
            <Card className="p-6 bg-white border">
              <h3 className="mb-4">Recent Reports</h3>
              <ScrollArea className="h-[400px] pr-4">
                <div className="space-y-3">
                  {reports.map((report) => (
                    <ReportCard key={report.id} report={report} />
                  ))}
                </div>
              </ScrollArea>
            </Card>
          </div>

          {/* Right Column - Heatmap */}
          <div className="space-y-6">
            <Card className="p-6 bg-white border">
              <div className="mb-4">
                <h2>Priority Heatmap</h2>
                <p className="text-muted-foreground mt-1">
                  Visual representation of reported issues across the
                  neighborhood
                </p>
              </div>
              <div className="h-[600px]">
                <HeatMap points={heatPoints} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#EF4444]"></div>
                  <span className="text-muted-foreground">Sidewalk Issues</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FB923C]"></div>
                  <span className="text-muted-foreground">Street Lights</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#3B82F6]"></div>
                  <span className="text-muted-foreground">Playground</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#A855F7]"></div>
                  <span className="text-muted-foreground">Other Issues</span>
                </div>
              </div>
            </Card>

            {/* Info Card */}
            <Card className="p-6 bg-[#F5F3FF] border">
              <h3 className="mb-3">How It Works</h3>
              <div className="space-y-3">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#E0CFFC] flex items-center justify-center text-[#7C3AED]">
                      {step}
                    </div>
                    <div>
                      <p className="text-muted-foreground">
                        {step === 1
                          ? "Snap a photo of the infrastructure issue"
                          : step === 2
                          ? "AI automatically categorizes and geotags the issue"
                          : step === 3
                          ? "Report is sent directly to city council or 311 system"
                          : "Issues appear on the heatmap to prioritize repairs"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
