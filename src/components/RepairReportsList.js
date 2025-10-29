"use client";
import { useEffect, useState } from "react";

export default function RepairReportsList({ showTitle = true, bare = false }) {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReports() {
      try {
        const response = await fetch("/api/repair-reports");
        const result = await response.json();
        if (result.success) setReports(result.data);
      } catch (error) {
        console.error("Error fetching reports:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchReports();
  }, []);

  if (loading) {
    return (
      <div className="border border-gray-200 bg-white p-8 rounded-2xl">
        <div className="flex items-center justify-center h-64 text-gray-600">
          Loading reports...
        </div>
      </div>
    );
  }

  const inner = (
    <>
      {showTitle && (
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          Recent Repair Reports
        </h3>
      )}

      <div className="space-y-6">
        {reports.map((report) => (
          <div
            key={report._id}
            className="border border-gray-200 rounded-xl p-4 bg-white"
          >
            {report.image?.data && (
              <img
                src={`data:image/jpeg;base64,${report.image.data}`}
                alt="Repair issue"
                className="w-full h-48 object-cover rounded-lg mb-4 border border-gray-200"
              />
            )}

            <div className="flex justify-between items-start mb-3">
              <span
                className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize ${
                  report.category === "streetlight"
                    ? "bg-yellow-100 text-yellow-800"
                    : report.category === "sidewalk"
                    ? "bg-gray-100 text-gray-800"
                    : report.category === "swing"
                    ? "bg-green-100 text-green-800"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {report.category}
              </span>

              <span
                className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize ${
                  report.priority === "high"
                    ? "bg-red-100 text-red-800"
                    : report.priority === "medium"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {report.priority} priority
              </span>
            </div>

            <p className="text-gray-700 text-sm leading-relaxed mb-3">
              {report.description}
            </p>

            <div className="text-xs text-gray-500">
              Reported on:{" "}
              {new Date(report.createdAt).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </div>
          </div>
        ))}

        {reports.length === 0 && (
          <div className="text-center text-gray-500 py-8">
            No repair reports yet.
          </div>
        )}
      </div>
    </>
  );

  if (bare) return inner;

  return (
    <div className="border border-gray-200 bg-white p-8 rounded-2xl">
      {inner}
    </div>
  );
}
