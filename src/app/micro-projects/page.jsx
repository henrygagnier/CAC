"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Sparkles } from "lucide-react";
import { MapPin } from "lucide-react";

export default function MicroProjectsPage() {
  // ----- auth gate -----
  const [authed, setAuthed] = useState(false);
  useEffect(() => {
    const t =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!t) {
      window.location.href = "/login";
    } else {
      setAuthed(true);
    }
  }, []);

  const [form, setForm] = useState({
    city: "Edison, NJ",
    interests: "litter, parks, climate",
    timeAvailable: "1–2 hours",
    groupSize: 2,
    gradeLevel: "High school",
    constraints: "",
  });
  const [allowGeneric, setAllowGeneric] = useState(false);

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // ----- community signals (from logged-in users) -----
  const [signalsLoading, setSignalsLoading] = useState(false);
  const [mySignals, setMySignals] = useState([]);
  const [citySignals, setCitySignals] = useState([]);

  const handle = (e) =>
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  async function fetchSignals(city) {
    setSignalsLoading(true);
    setErr("");
    try {
      const token = localStorage.getItem("token");
      const url = `/api/community/signals?city=${encodeURIComponent(city)}`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Ensure we only parse JSON
      const ct = res.headers.get("content-type") || "";
      const data = ct.includes("application/json")
        ? await res.json()
        : { error: "Bad response" };

      if (res.status === 401) {
        return (window.location.href = "/login");
      }
      if (!res.ok)
        throw new Error(data.error || "Failed to load community data");

      setMySignals(data.my || []);
      setCitySignals(data.city || []);
    } catch (e) {
      setErr(e.message || "Failed to load community data");
      setMySignals([]);
      setCitySignals([]);
    } finally {
      setSignalsLoading(false);
    }
  }

  useEffect(() => {
    if (authed) fetchSignals(form.city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed]);

  // ----- Add a new signal (logged-in only) -----
  const [newSignal, setNewSignal] = useState({
    type: "litter", // litter | noise | pollution
    place: "",
    notes: "",
    photoUrl: "",
  });

  // preview modal for photo
  const [previewImage, setPreviewImage] = useState(null);

  async function addSignal() {
    setErr("");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/community/signals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          city: form.city,
          type: newSignal.type,
          place: newSignal.place,
          notes: newSignal.notes,
          photoUrl: newSignal.photoUrl || undefined,
        }),
      });

      const ct = res.headers.get("content-type") || "";
      const data = ct.includes("application/json")
        ? await res.json()
        : { error: "Bad response" };

      if (!res.ok) throw new Error(data.error || "Could not save signal");
      // refresh list
      setNewSignal({ type: "litter", place: "", notes: "", photoUrl: "" });
      fetchSignals(form.city);
    } catch (e) {
      setErr(e.message || "Could not save signal");
    }
  }

  const mergedSignals = useMemo(() => {
    return {
      litterHotspots: [...mySignals, ...citySignals].filter(
        (s) => s.type === "litter"
      ),
      noiseComplaints: [...mySignals, ...citySignals].filter(
        (s) => s.type === "noise"
      ),
      pollutionNotes: [...mySignals, ...citySignals].filter(
        (s) => s.type === "pollution"
      ),
    };
  }, [mySignals, citySignals]);

  // ----- Generate micro-projects using real signals (or optional generic) -----
  async function generate() {
    setLoading(true);
    setErr("");
    setProjects([]);

    const haveAnySignals =
      mergedSignals.litterHotspots.length ||
      mergedSignals.noiseComplaints.length ||
      mergedSignals.pollutionNotes.length;

    if (!haveAnySignals && !allowGeneric) {
      setLoading(false);
      return setErr(
        "No local signals yet. Add some, or enable 'Allow generic ideas'."
      );
    }

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/micro-projects/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          interests: form.interests
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          litterHotspots: mergedSignals.litterHotspots.map(
            ({ place, notes }) => ({ place, notes })
          ),
          noiseComplaints: mergedSignals.noiseComplaints.map(
            ({ place, notes }) => ({ place, notes })
          ),
          pollutionNotes: mergedSignals.pollutionNotes.map(
            ({ place, notes }) => ({ place, notes })
          ),
          allowGeneric,
          useUserData: !allowGeneric,
        }),
      });

      const ct = res.headers.get("content-type") || "";
      const data = ct.includes("application/json")
        ? await res.json()
        : { error: "Bad response" };

      if (!res.ok) throw new Error(data.error || "Failed");
      setProjects(data.projects || []);
    } catch (e) {
      setErr(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  // ----- Save project to DB -----
  const [savedIds, setSavedIds] = useState({});
  async function saveProject(p) {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/micro-projects/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          city: form.city,
          inputs: { ...form, allowGeneric },
          project: p,
        }),
      });

      const ct = res.headers.get("content-type") || "";
      const data = ct.includes("application/json")
        ? await res.json()
        : { error: "Bad response" };

      if (!res.ok) throw new Error(data.error || "Save failed");
      setSavedIds((prev) => ({ ...prev, [p.title]: data.id || true }));
    } catch (e) {
      setErr(e.message || "Could not save");
    }
  }

  if (!authed) return null;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="sticky top-0 z-100000 border-b border-border bg-white shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-[#E0CFFC] p-2">
              <Sparkles className="h-6 w-6 text-[#7C3AED]" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Microproject AI</h1>
              <p className="text-sm text-muted-foreground">
                Data-driven community project ideas
              </p>
            </div>
          </div>
          <Button variant="outline">
            <MapPin className="mr-2 h-4 w-4" />
            Rochester, NY
          </Button>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* left */}
          <div className="lg:col-span-3 space-y-4">
            <div className="rounded-2xl p-8 shadow bg-white border border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900">
                Your Preferences
              </h1>
              <p className="text-gray-600 mt-1">
                Use your community’s real signals. Enable “generic ideas” only
                when you don’t have data yet.
              </p>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="City"
                  name="city"
                  value={form.city}
                  onChange={handle}
                  className="text-gray-900"
                />
                <Input
                  label="Interests (comma-separated)"
                  name="interests"
                  value={form.interests}
                  onChange={handle}
                  className="text-gray-900"
                />
                <Input
                  label="Time Available"
                  name="timeAvailable"
                  value={form.timeAvailable}
                  onChange={handle}
                  className="text-gray-900"
                />
                <Input
                  label="Group Size"
                  name="groupSize"
                  value={form.groupSize}
                  onChange={handle}
                  className="text-gray-900"
                />
                <Input
                  label="Grade Level"
                  name="gradeLevel"
                  value={form.gradeLevel}
                  onChange={handle}
                  className="text-gray-900"
                />
                <Input
                  label="Constraints (optional)"
                  name="constraints"
                  value={form.constraints}
                  onChange={handle}
                  className="text-gray-900"
                />
              </div>

              <label className="mt-4 flex items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4"
                  checked={allowGeneric}
                  onChange={(e) => setAllowGeneric(e.target.checked)}
                />
                <span className="text-sm">
                  Allow AI to propose{" "}
                  <span className="font-semibold">generic ideas</span> when no
                  local signals exist
                </span>
              </label>

              <div className="mt-5 flex flex-wrap gap-3">
                <Button onClick={generate} loading={loading}>
                  Generate Projects
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => fetchSignals(form.city)}
                  loading={signalsLoading}
                >
                  Refresh Community Data
                </Button>
              </div>

              {err && (
                <div className="mt-4 bg-red-100 text-red-700 border border-red-200 rounded-lg p-3">
                  {err}
                </div>
              )}
            </div>

            {/* results */}
            {projects.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {projects.map((p, i) => (
                  <div
                    key={i}
                    className="rounded-2xl p-8 bg-white border border-gray-200 shadow hover:shadow-lg transition leading-relaxed break-words"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold text-gray-900">
                        {p.title}
                      </h3>
                      <span className="text-xs text-gray-500">
                        {p.location_hint}
                      </span>
                    </div>
                    <p className="mt-2 text-gray-700">{p.why_it_matters}</p>

                    <div className="mt-3">
                      <h4 className="font-medium text-gray-900">Steps</h4>
                      <ol className="list-decimal ml-5 space-y-1 mt-1 text-gray-700">
                        {(p.steps || []).map((s, j) => (
                          <li key={j}>{s}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                      <div>
                        <h4 className="font-medium text-gray-900">Materials</h4>
                        <ul className="list-disc ml-5 text-gray-700">
                          {(p.materials || []).map((m, j) => (
                            <li key={j}>{m}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">Partners</h4>
                        <ul className="list-disc ml-5 text-gray-700">
                          {(p.partners || []).map((m, j) => (
                            <li key={j}>{m}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">Impact</h4>
                        <p className="text-gray-700">
                          {p.impact?.metric
                            ? `${p.impact.metric}: ${p.impact.target}`
                            : "TBD"}
                        </p>
                      </div>
                    </div>

                    {p.risks_safety?.length > 0 && (
                      <div className="mt-3">
                        <h4 className="font-medium text-gray-900">
                          Risks & Safety
                        </h4>
                        <ul className="list-disc ml-5 text-gray-700">
                          {p.risks_safety.map((r, j) => (
                            <li key={j}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-3 text-sm italic text-gray-600">
                      Pitch: {p.pitch}
                    </div>

                    <div className="mt-4 flex gap-3 items-center">
                      <Button
                        variant="secondary"
                        onClick={() => saveProject(p)}
                      >
                        {savedIds[p.title] ? "Saved ✓" : "Save"}
                      </Button>
                      {savedIds[p.title] && (
                        <Link
                          href="/projects"
                          className="text-sm text-indigo-600 underline"
                        >
                          View in My Projects →
                        </Link>
                      )}
                      <Link
                        href="/dashboard"
                        className="text-sm px-3 py-2 rounded-lg border border-gray-200 hover:bg-white"
                      >
                        Back to Dashboard
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* right */}
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl p-8 bg-white border border-gray-200 shadow">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  Community Signals
                </h2>
                <span className="text-xs text-gray-500">
                  {signalsLoading
                    ? "Loading..."
                    : `${mySignals.length + citySignals.length} total`}
                </span>
              </div>

              {/* add signal */}
              <div className="mt-4 grid grid-cols-1 gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">
                      Type
                    </label>
                    <select
                      className="w-full rounded-md border px-3 py-2 bg-white text-gray-900 appearance-none"
                      value={newSignal.type}
                      onChange={(e) =>
                        setNewSignal({ ...newSignal, type: e.target.value })
                      }
                    >
                      <option value="litter">Litter</option>
                      <option value="noise">Noise</option>
                      <option value="pollution">Pollution</option>
                    </select>
                  </div>
                  <Input
                    label="Place"
                    value={newSignal.place}
                    onChange={(e) =>
                      setNewSignal({ ...newSignal, place: e.target.value })
                    }
                    placeholder="Lincoln Park"
                    className="text-gray-900"
                  />
                </div>

                <Input
                  label="Notes"
                  value={newSignal.notes}
                  onChange={(e) =>
                    setNewSignal({ ...newSignal, notes: e.target.value })
                  }
                  placeholder="Overflowing bins near playground"
                  className="text-gray-900"
                />

                {/* Photo URL + small preview button */}
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-700">
                    Photo URL (optional)
                  </label>
                  <div className="grid grid-cols-[1fr_auto] gap-3 items-center">
                    <input
                      className="w-full rounded-md border px-3 py-2 text-gray-900"
                      placeholder="https://…"
                      value={newSignal.photoUrl}
                      onChange={(e) =>
                        setNewSignal({ ...newSignal, photoUrl: e.target.value })
                      }
                    />
                    {newSignal.photoUrl ? (
                      <button
                        type="button"
                        onClick={() => setPreviewImage(newSignal.photoUrl)}
                        className="h-12 w-12 rounded-lg overflow-hidden border border-gray-200 bg-white hover:bg-white"
                        title="Preview"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={newSignal.photoUrl}
                          alt="preview"
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </button>
                    ) : (
                      <div className="h-12 w-12 rounded-lg border border-gray-100 bg-white opacity-50" />
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button onClick={addSignal}>Add Signal</Button>
                  <Button
                    variant="secondary"
                    onClick={() => fetchSignals(form.city)}
                  >
                    Refresh
                  </Button>
                </div>
              </div>

              {/* lists */}
              <div className="mt-6 grid grid-cols-1 gap-4">
                {["litter", "noise", "pollution"].map((t) => {
                  const list = [...mySignals, ...citySignals].filter(
                    (s) => s.type === t
                  );
                  if (!list.length) return null;
                  return (
                    <div
                      key={t}
                      className="rounded-xl border border-gray-100 bg-white p-4"
                    >
                      <h3 className="font-medium capitalize mb-2 text-gray-900">
                        {t}
                      </h3>
                      <ul className="space-y-2 text-sm text-gray-700">
                        {list.map((s, idx) => (
                          <li
                            key={s._id ?? `${t}-${s.place}-${s.notes}-${idx}`}
                            className="flex items-start justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="font-medium break-words text-gray-900">
                                {s.place || "Unnamed location"}
                              </div>
                              {s.notes && (
                                <div className="text-gray-600 break-words">
                                  {s.notes}
                                </div>
                              )}
                            </div>
                            {s.photoUrl && (
                              <a
                                href={s.photoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-indigo-600 hover:underline shrink-0"
                              >
                                photo
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl p-8 bg-white border border-gray-200 shadow">
              <p className="text-sm text-gray-600">
                Tips: Add a few signals first. The generator will strictly use
                them unless you enable “Allow generic ideas.”
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* image preview modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-6"
          onClick={() => setPreviewImage(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewImage}
            alt="full"
            className="max-h-full max-w-full rounded-xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
