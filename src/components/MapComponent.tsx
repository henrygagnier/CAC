// MapComponent.tsx
"use client";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import { useState } from "react";

interface MapComponentProps {
  center: [number, number];
  zoom: number;
  children?: React.ReactNode;
}

function ChangeView({
  center,
  zoom,
}: {
  center: [number, number];
  zoom: number;
}) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export default function MapComponent({
  center,
  zoom,
  children,
}: MapComponentProps) {
  const mapRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [mapKey, setMapKey] = useState(0);

  // Render only after mount (avoids StrictMode double-init in dev) and
  // ensure any leftover Leaflet container is removed before first mount.
  useEffect(() => {
    try {
      const root = containerRef.current;
      if (root) {
        const existing = root.querySelector(".leaflet-container") as any;
        if (existing) {
          try {
            // Remove the existing Leaflet DOM to avoid _leaflet_id conflicts
            existing.remove();
          } catch {}
        }
      }
    } finally {
      setMapKey((k) => k + 1);
      setReady(true);
    }
  }, []);

  useEffect(() => {
    return () => {
      // Ensure any leftover map is removed on unmount to avoid Leaflet complaining
      if (mapRef.current && typeof mapRef.current.remove === "function") {
        try {
          mapRef.current.remove();
        } catch (err) {
          // ignore
        }
        mapRef.current = null;
      }
      // Also ensure any lingering leaflet container DOM is removed
      const root = containerRef.current;
      if (root) {
        const existing = root.querySelector(".leaflet-container");
        if (existing && existing.parentElement === root) {
          try {
            root.removeChild(existing);
          } catch {}
        }
      }
    };
  }, []);

  // Debug logging to help trace double-initialization in browser console
  useEffect(() => {
    if (mapRef.current) {
      try {
        // mapRef.current is the map instance exposed by MapContainer
        // log creation
        // eslint-disable-next-line no-console
        console.debug("MapComponent mounted map", mapRef.current);
      } catch (err) {
        // ignore
      }
    }
    return () => {
      // eslint-disable-next-line no-console
      console.debug("MapComponent unmount cleanup");
    };
  }, [mapRef.current]);

  return (
    <div className="w-full h-72 md:h-96" ref={containerRef}>
      {ready ? (
        <MapContainer
          key={mapKey}
          ref={mapRef}
          center={center}
          zoom={zoom}
          scrollWheelZoom={true}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {/* Automatically update view when center changes */}
          <ChangeView center={center} zoom={zoom} />
          {children}
        </MapContainer>
      ) : null}
    </div>
  );
}
