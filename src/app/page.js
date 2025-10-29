"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, BarChart3, MapPin, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-violet-600 to-fuchsia-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 sm:py-32 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Empower Your Community with{" "}
            <span className="text-yellow-300">CivicAI</span>
          </h1>
          <p className="mt-6 text-lg max-w-2xl mx-auto text-indigo-100">
            AI-powered tools for civic engagement — transforming local issues
            into data-driven solutions that create real impact.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/micro-projects">
              <Button className="bg-white text-indigo-700 hover:bg-indigo-100 text-lg px-6 py-3 rounded-xl">
                Get Started
              </Button>
            </Link>
            <Link href="/about">
              <Button
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-indigo-700 text-lg px-6 py-3 rounded-xl"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            How CivicAI Works
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Empowering citizens, students, and city leaders through AI insights
            and data visualization.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <MapPin className="w-8 h-8 text-indigo-600" />,
                title: "Smart Issue Mapping",
                desc: "Snap a photo of local problems and watch AI automatically categorize and map them.",
              },
              {
                icon: <BarChart3 className="w-8 h-8 text-indigo-600" />,
                title: "AI-Driven Insights",
                desc: "Analyze trends, priorities, and resolutions across your city in real-time.",
              },
              {
                icon: <Zap className="w-8 h-8 text-indigo-600" />,
                title: "Actionable Reports",
                desc: "Generate community reports and share them directly with city councils.",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="p-8 bg-gray-50 rounded-2xl shadow-sm border hover:shadow-lg transition-all duration-300"
              >
                <div className="flex justify-center mb-4">{f.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / Impact */}
      <section className="bg-gray-100 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Community Impact</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Real people, real data, real change.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "We identified 120+ sidewalk issues in our neighborhood and submitted them with AI assistance!",
                name: "Riverdale High Students",
              },
              {
                quote:
                  "CivicAI turned our complaints into organized data that city officials actually used.",
                name: "Downtown Residents’ Council",
              },
              {
                quote:
                  "Our city dashboard now updates automatically with verified citizen reports — game changer!",
                name: "City of Brookfield",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="p-8 bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all"
              >
                <p className="text-gray-700 italic mb-4">“{t.quote}”</p>
                <h4 className="text-indigo-700 font-semibold">{t.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-6">Join the CivicAI Movement</h2>
          <p className="text-indigo-100 mb-8 text-lg">
            Be part of a smarter, more connected community. Start mapping change
            today.
          </p>
          <Link href="/micro-projects">
            <Button className="bg-white text-indigo-700 text-lg hover:bg-indigo-100 px-8 py-4 rounded-xl">
              Start Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} CivicAI. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
