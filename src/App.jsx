import React, { useEffect, useState, useMemo, useRef } from "react";
import EarthquakeMap from "./EarthquakeMap";

const USGS_URL =
  "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson";

export default function App() {
  const [quakes, setQuakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [minMag, setMinMag] = useState(0);
  const [sortOrder, setSortOrder] = useState("desc"); // desc or asc
  const mapRef = useRef();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetch(USGS_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Network response not OK");
        return res.json();
      })
      .then((data) => {
        if (!mounted) return;
        const features = (data.features || []).map((f) => ({
          id: f.id,
          mag: f.properties.mag,
          place: f.properties.place,
          time: f.properties.time,
          url: f.properties.url,
          depth: f.geometry.coordinates[2],
          coords: [f.geometry.coordinates[1], f.geometry.coordinates[0]]
        }));
        setQuakes(features);
        setError(null);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch earthquake data.");
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return quakes
      .filter((q) => q.mag !== null && q.mag >= minMag)
      .sort((a, b) =>
        sortOrder === "desc" ? b.mag - a.mag : a.mag - b.mag
      );
  }, [quakes, minMag, sortOrder]);

  function onListItemClick(q) {
    if (mapRef.current?.flyTo) mapRef.current.flyTo(q.coords, 6);
    // optionally open popup via event bus (we pass a ref)
    if (mapRef.current?.openPopupOn) mapRef.current.openPopupOn(q.id);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Earthquake Visualizer — Past 24 hours</h1>
        <p className="subtitle">Data source: USGS (all_day)</p>
      </header>

      <div className="controls">
        <label>
          Min magnitude: <strong>{minMag}</strong>
        </label>
        <input
          type="range"
          min="0"
          max="8"
          step="0.1"
          value={minMag}
          onChange={(e) => setMinMag(Number(e.target.value))}
        />
        <label>
          Sort:
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="desc">Magnitude descending</option>
            <option value="asc">Magnitude ascending</option>
          </select>
        </label>
        <div className="meta">
          {loading ? (
            <span>Loading…</span>
          ) : error ? (
            <span className="error">{error}</span>
          ) : (
            <span>{filtered.length} events found</span>
          )}
        </div>
      </div>

      <main className="main">
        <aside className="sidebar">
          <h2>Earthquakes</h2>
          {loading && <div className="msg">Loading data…</div>}
          {error && <div className="msg error">{error}</div>}
          {!loading && !error && filtered.length === 0 && (
            <div className="msg">No earthquakes match your filter.</div>
          )}
          <ul className="quake-list">
            {filtered.map((q) => (
              <li key={q.id} onClick={() => onListItemClick(q)}>
                <div className="ql-top">
                  <span className="mag">M {q.mag?.toFixed(1)}</span>
                  <span className="place">{q.place}</span>
                </div>
                <div className="ql-bottom">
                  <small>
                    Depth: {q.depth} km •{" "}
                    {new Date(q.time).toLocaleString()}
                  </small>
                </div>
              </li>
            ))}
          </ul>
          <footer className="sidebar-footer">
            <small>
              Source: USGS — <a href={USGS_URL}>feed</a>
            </small>
          </footer>
        </aside>

        <section className="map-area">
          <EarthquakeMap
            ref={mapRef}
            earthquakes={filtered}
            initialCenter={[20, 0]}
            initialZoom={2}
          />
        </section>
      </main>
    </div>
  );
}
