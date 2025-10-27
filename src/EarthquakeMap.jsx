import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

function depthColor(depth) {
  if (depth < 10) return "#2ECC71";
  if (depth < 50) return "#F1C40F";
  if (depth < 100) return "#E67E22";
  return "#E74C3C";
}

function ZoomTo({ coords, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (coords) map.flyTo(coords, zoom || 6);
  }, [coords, zoom, map]);
  return null;
}

const EarthquakeMap = forwardRef(({ earthquakes, initialCenter, initialZoom }, ref) => {
  const mapRef = useRef();
  const popRefs = useRef({});

  // Expose functions to parent via ref
  useImperativeHandle(ref, () => ({
    flyTo(coords, zoom = 6) {
      const map = mapRef.current;
      if (map) map.flyTo(coords, zoom);
    },
    openPopupOn(id) {
      const popup = popRefs.current[id];
      if (popup) popup.openOn(mapRef.current);
    }
  }));

  // create a plain map instance accessor
  function whenCreated(mapInstance) {
    mapRef.current = mapInstance;
  }

  return (
    <MapContainer
      center={initialCenter}
      zoom={initialZoom}
      style={{ height: "100%", width: "100%" }}
      whenCreated={whenCreated}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {earthquakes.map((q) => {
        const radius = Math.max(4, (q.mag ?? 0) * 4 + 2);
        const color = depthColor(q.depth ?? 0);
        return (
          <CircleMarker
            key={q.id}
            center={q.coords}
            radius={radius}
            pathOptions={{ color, fillColor: color, fillOpacity: 0.6, weight: 1 }}
            eventHandlers={{
              click: () => {
                // optional: fly on click
                if (mapRef.current) mapRef.current.flyTo(q.coords, 5);
              }
            }}
          >
            <Popup ref={(el) => (popRefs.current[q.id] = el)}>
              <div style={{ minWidth: 220 }}>
                <strong>M {q.mag?.toFixed(1)}</strong> — {q.place}
                <br />
                Depth: {q.depth} km
                <br />
                Time: {new Date(q.time).toLocaleString()}
                <br />
                <a href={q.url} target="_blank" rel="noreferrer">
                  View on USGS
                </a>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
});

export default EarthquakeMap;
