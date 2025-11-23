"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons in Leaflet
let leafletInitialized = false;

if (typeof window !== 'undefined' && !leafletInitialized) {
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    iconUrl: require("leaflet/dist/images/marker-icon.png"),
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
  });
  leafletInitialized = true;
}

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
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Add marker
    const marker = L.marker(position).addTo(map);

    // Add popup to marker
    marker.bindPopup(`
      <div style="text-align: center;">
        <p style="font-weight: 600; margin: 0;">${countryData.name.common}</p>
        ${countryData.capital ? `<p style="font-size: 14px; color: #6B7280; margin: 4px 0 0 0;">Capital: ${countryData.capital[0]}</p>` : ''}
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
