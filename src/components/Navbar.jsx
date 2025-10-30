"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isAuthed, setIsAuthed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      setIsAuthed(Boolean(token));
    } catch {
      setIsAuthed(false);
    }
  }, []);

  const handleSignOut = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      setIsAuthed(false);
      window.location.href = "/login";
    }
  };

  const authLinks = [
    { label: "Repair Dashboard", href: "/repair-dashboard" },
    { label: "Micro-Projects", href: "/micro-projects" },
    { label: "My Projects", href: "/projects" },
  ];

  const guestLinks = [
    { label: "Sign in", href: "/login" },
    { label: "Register", href: "/register" },
  ];

  const linksToRender = isAuthed ? authLinks : guestLinks;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-26 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-black">
          CivicAI
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-3 text-black">
          {linksToRender.map((link) =>
            link.label === "Sign out" ? (
              <Button
                key={link.label}
                variant="outline"
                size="sm"
                onClick={handleSignOut}
              >
                Sign out
              </Button>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#F3E8FF] "
              >
                {link.label}
              </Link>
            )
          )}
          {isAuthed && (
            <Button
              variant="outline"
              size="sm"
              className="ml-2"
              onClick={handleSignOut}
            >
              Sign out
            </Button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-md hover:bg-gray-100"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-inner px-6 pb-4 flex flex-col gap-2">
          {linksToRender.map((link) =>
            link.label === "Sign out" ? (
              <Button
                key={link.label}
                variant="outline"
                size="sm"
                onClick={handleSignOut}
              >
                Sign out
              </Button>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#F3E8FF] transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      )}
    </nav>
  );
}
