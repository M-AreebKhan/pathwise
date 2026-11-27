
"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";

import L from "leaflet";
import type { LatLngExpression } from "leaflet";

// Demo coordinates - real campus locations nahi hain
const locations: Record<string, [number, number]> = {
  "Main Gate": [24.8607, 67.0011],
  "Library": [24.8613, 67.0017],
  "Canteen": [24.8604, 67.0022],
  "Computer Lab": [24.8620, 67.0025],
};

type CampusMapProps = {
  route: string[];
};

// Custom location marker
const markerIcon = L.divIcon({
  className: "",
  html: `
    <div style="
      background: #06b6d4;
      width: 18px;
      height: 18px;
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 8px #0005;
    "></div>
  `,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

export default function CampusMap({
  route,
}: CampusMapProps) {
  const routeCoordinates: LatLngExpression[] = route
    .filter((name) => locations[name])
    .map((name) => locations[name]);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10">

      <MapContainer
        center={[24.8612, 67.0018]}
        zoom={18}
        minZoom={15}
        maxZoom={20}
        scrollWheelZoom={true}
        doubleClickZoom={true}
        zoomControl={true}
        style={{ height: "650px", width: "100%" }}
      >

        {/* Map background */}
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={20}
          maxNativeZoom={19}
        />

        {/* Campus location markers */}
        {Object.entries(locations).map(
          ([name, position]) => (
            <Marker
              key={name}
              position={position}
              icon={markerIcon}
            >
              <Popup>{name}</Popup>
            </Marker>
          )
        )}

        {/* Shortest route blue line */}
        {routeCoordinates.length > 1 && (
          <Polyline
            positions={routeCoordinates}
            pathOptions={{
              color: "#06b6d4",
              weight: 6,
              opacity: 0.9,
            }}
          />
        )}

      </MapContainer>

    </div>
  );
}
