"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function CountryMapClient({ countryData }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Clean up previous map instance
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const position = [countryData.latlng[0], countryData.latlng[1]];

    // Create new map instance
    const map = L.map(mapRef.current, {
      center: position,
      zoom: 5,
      scrollWheelZoom: false,
    });

    // Add tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Use CDN URLs for markers to avoid issues with Next.js image imports
    const customIcon = L.icon({
      iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
      iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
      shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });

    // Add marker with custom icon
    const marker = L.marker(position, { icon: customIcon }).addTo(map);

    // Add popup to marker
    marker.bindPopup(`
      <div style="text-align: center;">
        <p style="font-weight: 600; margin: 0;">${countryData.name.common}</p>
        ${
          countryData.capital
            ? `<p style="font-size: 14px; color: #6B7280; margin: 4px 0 0 0;">Capital: ${countryData.capital[0]}</p>`
            : ""
        }
      </div>
    `);

    // Store map instance for cleanup
    mapInstanceRef.current = map;

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [countryData]);

  return (
    <div
      ref={mapRef}
      style={{ height: "100%", width: "100%" }}
      className="rounded-lg"
    />
  );
}
