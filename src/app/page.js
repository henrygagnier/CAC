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
      <div className="min-h-screen flex flex-col bg-gray-50">
        {/* Animated gradient backdrop */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(99,102,241,0.25),transparent_60%),radial-gradient(50%_50%_at_0%_100%,rgba(168,85,247,0.25),transparent_60%),radial-gradient(50%_50%_at_100%_100%,rgba(59,130,246,0.25),transparent_60%)] animate-[pulse_9s_ease-in-out_infinite]" />
        </div>

        <Navbar />

        <main className="flex-grow pt-16">
          {/* Hero Section */}
          <section className="relative text-white">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 via-violet-600 to-fuchsia-600" />
            <div className="relative py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div className="transition-all duration-500 ease-out translate-y-0 hover:-translate-y-1">
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight drop-shadow-sm">
                      Turn Local Data Into Real Community Change
                    </h1>
                    <p className="mt-4 text-xl/8 text-indigo-100">
                      CivicAI Action Hub empowers students to transform community
                      data into actionable projects, and repair requests. We want to provide change with an ever-updating app.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                      <Link
                          href="/micro-projects"
                          className="inline-flex items-center justify-center bg-white text-indigo-700 px-6 py-3 rounded-xl font-semibold shadow hover:shadow-lg transition-all hover:-translate-y-0.5"
                      >
                        Get Started Now
                        <span className="ml-2">→</span>
                      </Link>
                      <Link
                          href="/micro-projects"
                          className="inline-flex items-center justify-center border-2 border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-indigo-700 transition-all hover:-translate-y-0.5"
                      >
                        View Demo
                      </Link>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="bg-white/20 p-6 rounded-2xl backdrop-blur-sm shadow-lg ring-1 ring-white/30 transition-all duration-500 hover:scale-[1.02]">
                      <div className="bg-white/10 p-4 rounded-xl border border-white/20">
                        <div className="h-64 flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-5xl mb-4 animate-bounce">📊</div>
                            <p className="text-lg">AI-Powered Community Insights</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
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

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    icon: "🔍",
                    title: "AI Micro-Project Generator",
                    desc:
                        "Scans local community data and suggests personalized micro-projects for students, built for class projects and civic engagement.",
                  },
                  {
                    icon: "🛠️",
                    title: "Neighborhood Repair AI",
                    desc:
                        "Residents snap issues; AI categorizes and geotags them into a repair heatmap to prioritize fixes.",
                  },

                ].map((f, i) => (
                    <div
                        key={i}
                        className="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                    >
                      <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 text-xl mb-4 group-hover:scale-110 transition-transform">
                        {f.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
                      <p className="mt-2 text-gray-600">{f.desc}</p>
                      {f.title === "AI Micro-Project Generator" && (
                          <div className="mt-4">
                            <Link
                                href="/micro-projects"
                                className="inline-flex items-center text-indigo-700 font-semibold hover:underline"
                            >
                              Try it now <span className="ml-1">→</span>
                            </Link>
                          </div>
                      )}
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
