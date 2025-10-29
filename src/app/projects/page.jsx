"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function MyProjectsPage() {
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    const t = localStorage.getItem("token");
    if (!t) {
      window.location.href = "/login";
      return;
    }
    setAuthed(true);
    (async () => {
      try {
        const res = await fetch("/api/micro-projects/list", {
          headers: { Authorization: `Bearer ${t}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load");
        setItems(data.items || []);
      } catch (e) {
        setErr(e.message || "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (!authed) return null;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {err && (
          <div className="bg-red-100 text-red-700 border border-red-200 rounded-lg p-3 mb-6">
            {err}
          </div>
        )}
        {loading ? (
          <div className="text-gray-600">Loading…</div>
        ) : items.length === 0 ? (
          <div className="text-gray-600">
            You haven’t saved any projects yet.{" "}
            <Link href="/micro-projects" className="text-indigo-600 underline">
              Generate one
            </Link>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((it) => (
              <article
                key={it._id}
                className="rounded-2xl p-8 bg-white border border-gray-200 shadow leading-relaxed break-words"
              >
                <header className="flex justify-between items-start gap-3">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {it.project?.title || "Untitled"}
                  </h2>
                  <div className="text-xs text-gray-500 text-right shrink-0">
                    {new Date(it.createdAt).toLocaleString()}
                    <div className="text-gray-400">
                      {it.city || it.inputs?.city || ""}
                    </div>
                  </div>
                </header>

                {it.project?.why_it_matters && (
                  <p className="mt-2 text-gray-700">
                    {it.project.why_it_matters}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <section>
                    <h3 className="font-medium text-gray-900">Steps</h3>
                    <ol className="list-decimal ml-5 mt-1 space-y-1 text-gray-700">
                      {(it.project?.steps || []).map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                  </section>
                  <section>
                    <h3 className="font-medium text-gray-900">Materials</h3>
                    <ul className="list-disc ml-5 mt-1 text-gray-700">
                      {(it.project?.materials || []).map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </section>
                  <section>
                    <h3 className="font-medium text-gray-900">Partners</h3>
                    <ul className="list-disc ml-5 mt-1 text-gray-700">
                      {(it.project?.partners || []).map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </section>
                </div>

                <div className="mt-3 text-sm text-gray-700">
                  <strong>Impact:</strong>{" "}
                  {it.project?.impact?.metric
                    ? `${it.project.impact.metric}: ${it.project.impact.target}`
                    : "TBD"}
                </div>

                {it.project?.risks_safety?.length > 0 && (
                  <div className="mt-3">
                    <h3 className="font-medium text-gray-900">
                      Risks & Safety
                    </h3>
                    <ul className="list-disc ml-5 text-gray-700">
                      {it.project.risks_safety.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {it.project?.pitch && (
                  <div className="mt-3 text-sm italic text-gray-600">
                    Pitch: {it.project.pitch}
                  </div>
                )}

                <footer className="mt-4 flex gap-3">
                  <Link
                    href="/micro-projects"
                    className="text-sm px-3 py-2 rounded-lg border border-gray-200 hover:bg-white"
                  >
                    Generate more
                  </Link>
                  <Button
                    variant="secondary"
                    onClick={() =>
                      navigator.clipboard.writeText(JSON.stringify(it, null, 2))
                    }
                  >
                    Copy JSON
                  </Button>
                </footer>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
