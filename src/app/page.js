"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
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
                      data into actionable projects, repair requests, and policy
                      recommendations.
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
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-gray-900">
                  How CivicAI Transforms Communities
                </h2>
                <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                  One powerful, student-first platform that turns signals into action.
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
                  {
                    icon: "🤝",
                    title: "Civic Volunteer Matchmaker",
                    desc:
                        "Matches volunteers’ skills to nonprofit projects or student cleanups, building a living local skills network.",
                  },
                  {
                    icon: "🗺️",
                    title: "Civic Climate Mapper",
                    desc:
                        "Visualizes 10–20 year climate projections for heat, flood, and air quality to guide resilience planning.",
                  },
                  {
                    icon: "📝",
                    title: "Council-Ready Reports",
                    desc:
                        "Auto-compiles outcomes into polished summaries and charts for school boards and city councils.",
                  },
                  {
                    icon: "⚡",
                    title: "Local Energy Optimizer",
                    desc:
                        "Analyzes household utility usage and recommends money-saving, CO₂-cutting behavior changes.",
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
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-indigo-700 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold">Ready to Transform Your Community?</h2>
              <p className="mt-4 text-lg max-w-3xl mx-auto text-indigo-100">
                Join students and neighbors already making a difference with CivicAI Action Hub.
              </p>
              <div className="mt-8">
                <Link
                    href="/micro-projects"
                    className="inline-flex items-center bg-white text-indigo-700 px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5 text-lg"
                >
                  Get Started Free <span className="ml-2">→</span>
                </Link>
              </div>
              <p className="mt-4 text-indigo-200">No credit card required. Free forever for students.</p>
            </div>
          </section>
        </main>

        <Footer />

        {/* simple keyframes for the soft backdrop pulse */}
        <style jsx global>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.65; filter: blur(0px); }
          50% { opacity: 1; filter: blur(1px); }
        }
      `}</style>
      </div>
  );
}
