"use client";
import { useEffect, useState } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import { Marker, Popup } from "react-leaflet";

const CurrentLocationIcon = new L.Icon({
  iconUrl:
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDhDNTEuNjU2ODUgOCA5IDEwLjM0MzEgOSAxM0M5IDE1LjY1NjkgMTAuMzQzMSAxNyAxMyAxN0MxNS42NTY5IDE3IDE3IDE1LjY1NjkgMTcgMTNDMTcgMTAuMzQzMSAxNS42NTY5IDggMTMgOFoiIGZpbGw9IiMzNTg0QzYiLz4KPHBhdGggZD0iTTEzIDkuNUMxNC4zODA3IDkuNSAxNS41IDEwLjYxOTMgMTUuNSAxMkMxNS41IDEzLjM4MDcgMTQuMzgwNyAxNC41IDEzIDE0LjVDMTEuNjE5MyAxNC41IDEwLjUgMTMuMzgwNyAxMC41IDEyQzEwLjUgMTAuNjE5MyAxMS42MTkzIDkuNSAxMyA5LjVaTTEzIDExQzEyLjQ0NzcgMTEgMTIgMTEuNDQ3NyAxMiAxMkMxMiAxMi41NTIzIDEyLjQ0NzcgMTMgMTMgMTNDMTMuNTUyMyAxMyAxNCAxMi41NTIzIDE0IDEyQzE0IDExLjQ0NzcgMTMuNTUyMyAxMSAxMyAxMVoiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPgo=",
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

export function CurrentLocation({ onLocationFound }) {
  const map = useMap();
  const [currentLocation, setCurrentLocation] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const location = [latitude, longitude];
          setCurrentLocation(location);

          // Only pan to location, don't set the view which causes re-renders
          map.panTo(location);
          onLocationFound(latitude, longitude);
        },
        (error) => {
          console.error("Error getting location:", error);
          alert(
            "Could not get your current location. Please allow location access or click on the map to select a location."
          );
        }
      );
    }
  }, []);

  return currentLocation ? null : null;
}
