"use client";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

export default function MapComponent({ center, zoom, children }) {
  useEffect(() => {
    // Prevent SSR issues
    if (typeof window === "undefined") return;
  }, []);

  return (
    <div className="w-full h-72 md:h-96">
      <MapContainer
        key={`${center[0]}-${center[1]}`} // ensures re-render when location changes
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {children}
      </MapContainer>
    </div>
  );
}
