"use client";

import { useState } from "react";
import Link from "next/link";
import Input from "@/components/UI/Input";
import Button from "@/components/UI/Button";

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [loc, setLoc] = useState(null); // { lat, lng }
  const [geoStatus, setGeoStatus] = useState("idle"); // idle | getting | ok | denied | error
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handle = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  function getLocation() {
    if (!navigator.geolocation) {
      setGeoStatus("error");
      setErr("Geolocation not supported by this browser.");
      return;
    }
    setErr("");
    setGeoStatus("getting");
    navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setGeoStatus("ok");
        },
        (e) => {
          setGeoStatus(e.code === 1 ? "denied" : "error");
          if (e.code === 1) setErr("Location permission was denied.");
          else setErr("Unable to get your location.");
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    );
  }

  async function submit() {
    setLoading(true);
    setErr("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.username,
          email: form.email,
          password: form.password,
          location: loc || undefined, // optional
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");
      // store token and go home (dashboard)
      localStorage.setItem("token", data.token);
      window.location.href = "/";
    } catch (e) {
      setErr(e.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  const geoBadge =
      geoStatus === "ok"
          ? "✓ location saved"
          : geoStatus === "getting"
              ? "Getting location..."
              : geoStatus === "denied"
                  ? "Permission denied"
                  : geoStatus === "error"
                      ? "Location unavailable"
                      : "Optional";

  return (
      <div className="min-h-screen bg-[#0b1020] text-white flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl p-6 bg-white/5 border border-white/15 shadow">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold">Create your account</h1>
            <Link href="/" className="text-sm text-indigo-300 hover:underline">
              ← Home
            </Link>
          </div>

          {err && (
              <div className="mb-3 bg-red-600/15 text-red-200 border border-red-400/30 rounded-lg p-3">
                {err}
              </div>
          )}

          <div className="space-y-3">
            <Input
                label="Username"
                name="username"
                value={form.username}
                onChange={handle}
                placeholder="yourname"
                className="text-gray-900"
            />
            <Input
                label="Email"
                name="email"
                value={form.email}
                onChange={handle}
                placeholder="you@example.com"
                className="text-gray-900"
            />
            <Input
                label="Password"
                name="password"
                type="password"
                value={form.password}
                onChange={handle}
                placeholder="••••••••"
                className="text-gray-900"
            />

            <div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium mb-1">Location (optional)</label>
                <span className="text-xs text-white/70">{geoBadge}</span>
              </div>
              <div className="flex gap-3">
                <Button variant="secondary" onClick={getLocation}>
                  Use my location
                </Button>
                {loc && (
                    <div className="text-xs text-white/70 self-center">
                      lat: {loc.lat.toFixed(5)}, lng: {loc.lng.toFixed(5)}
                    </div>
                )}
              </div>
            </div>

            <Button className="w-full" onClick={submit} loading={loading}>
              Create account
            </Button>

            <p className="text-sm text-white/70">
              Already have an account?{" "}
              <Link href="/login" className="text-indigo-300 hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
  );
}
