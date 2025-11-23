"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

// Component to handle map view changes
function ChangeView({ center, zoom }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);

  return null;
}

export default function CountryMap({ countryData }) {
  if (!countryData || !countryData.latlng || countryData.latlng.length < 2) {
    return (
      <div className="w-full h-96 flex items-center justify-center bg-gray-100 rounded-lg">
        <p className="text-gray-600">Map coordinates not available</p>
      </div>
    );
  }

  const position = [countryData.latlng[0], countryData.latlng[1]];

  return (
    <div className="w-full h-96 rounded-lg overflow-hidden shadow-md z-0">
      <MapContainer
        key={`${position[0]}-${position[1]}`} // Force re-mount when coordinates change to avoid "Map container is already initialized"
        center={position}
        zoom={5}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={false}
      >
        <ChangeView center={position} zoom={5} />
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={position}>
          <Popup>
            <div className="text-center">
              <p className="font-semibold">{countryData.name.common}</p>
              {countryData.capital && (
                <p className="text-sm text-gray-600">
                  Capital: {countryData.capital[0]}
                </p>
              )}
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
