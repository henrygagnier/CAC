"use client";
import { useEffect, useState, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  useMap,
  CircleMarker,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import HeatmapLayer from "react-leaflet-heat-layer";

// Fit map bounds dynamically to data
function FitBounds({ points }) {
  const map = useMap();
  if (points.length > 0) {
    const bounds = points.map(([lat, lng]) => [lat, lng]);
    map.fitBounds(bounds, { padding: [50, 50] });
  }
  return null;
}

export default function RepairHeatmap({ showTitle = true, bare = false }) {
  const [heatmapData, setHeatmapData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mapCenter, setMapCenter] = useState([40.7128, -74.006]); // fallback NYC
  const [mounted, setMounted] = useState(false);
  const mapRef = useRef(null);
  const idRef = useRef(
    `repair-heatmap-${Math.random().toString(36).slice(2, 9)}`
  );

  // Ensure we render the map only after mount to avoid StrictMode double init
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    async function fetchHeatmapData() {
      try {
        const response = await fetch("/api/repair-reports/heatmap");
        const result = await response.json();

        if (result.success && result.data.length > 0) {
          setHeatmapData(result.data);

          const lats = result.data.map((item) => item.coordinates.lat);
          const lngs = result.data.map((item) => item.coordinates.lng);
          const avgLat = lats.reduce((a, b) => a + b) / lats.length;
          const avgLng = lngs.reduce((a, b) => a + b) / lngs.length;
          setMapCenter([avgLat, avgLng]);
        }
      } catch (error) {
        console.error("Error fetching heatmap data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchHeatmapData();
  }, []);

  useEffect(() => {
    return () => {
      if (mapRef.current && typeof mapRef.current.remove === "function") {
        try {
          mapRef.current.remove();
        } catch (err) {
          // ignore
        }
        mapRef.current = null;
      }
    };
  }, []);

  // Debug logging to trace map creation/removal in the browser console
  useEffect(() => {
    if (mapRef.current) {
      try {
        console.debug(
          "RepairHeatmap mounted map",
          idRef.current,
          mapRef.current
        );
      } catch (err) {}
    }
    return () => {
      console.debug("RepairHeatmap unmount cleanup", idRef.current);
    };
  }, [mapRef.current]);

  if (loading) {
    return (
      <div className="border border-gray-200 bg-white p-8 rounded-2xl">
        <div className="flex items-center justify-center h-64 text-gray-600">
          Loading heatmap...
        </div>
      </div>
    );
  }

  const points = heatmapData.map((item) => [
    item.coordinates.lat,
    item.coordinates.lng,
    item.heat || 1,
  ]);

  const inner = (
    <>
      {showTitle && (
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          Repair Heatmap
        </h3>
      )}

      <div className="h-[500px] w-full rounded-xl overflow-hidden border border-gray-200 bg-white z-0">
        {mounted && (
          <MapContainer
            ref={mapRef}
            center={mapCenter}
            zoom={12}
            style={{ height: "100%", width: "100%" }}
            scrollWheelZoom={true}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>'
              subdomains="abcd"
              maxZoom={20}
            />

            <HeatmapLayer
              latlngs={points}
              radius={35}
              blur={12}
              maxZoom={17}
              max={3.0}
            />

            {heatmapData.map((item, index) => (
              <CircleMarker
                key={index}
                center={[item.coordinates.lat, item.coordinates.lng]}
                radius={6}
                fillColor="#2563eb"
                color="#fff"
                weight={1}
                opacity={1}
                fillOpacity={0.9}
              >
                <Popup>
                  <div className="p-2 min-w-[200px]">
                    <div className="font-semibold text-base mb-2 text-gray-800">
                      Repair Report
                    </div>
                    <div className="space-y-1 text-sm text-gray-700">
                      <div>
                        <span className="font-medium">Location:</span>{" "}
                        {item.coordinates.lat.toFixed(4)},{" "}
                        {item.coordinates.lng.toFixed(4)}
                      </div>
                      <div>
                        <span className="font-medium">Reports:</span>{" "}
                        {item.count}
                      </div>
                      <div>
                        <span className="font-medium">Heat Level:</span>{" "}
                        {item.heat}
                      </div>
                      <div>
                        <span className="font-medium">Categories:</span>{" "}
                        <span className="text-gray-600">
                          {item.categories.join(", ")}
                        </span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            ))}

            <FitBounds points={points} />
          </MapContainer>
        )}
      </div>

      {heatmapData.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          No repair data available yet. Reports will appear here once submitted.
        </div>
      )}
    </>
  );

  if (bare) return inner;

  return (
    <div className="border border-gray-200 bg-white p-8 rounded-2xl">
      {inner}
    </div>
  );
}
