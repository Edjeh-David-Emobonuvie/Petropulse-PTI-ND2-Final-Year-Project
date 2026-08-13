export default function Home() {
  return (
    <main
      style={{
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        maxWidth: 640,
        margin: "4rem auto",
        padding: "0 1rem",
        color: "#1a2634",
      }}
    >
      <h1 style={{ marginBottom: "0.5rem" }}>PetroPulse API</h1>
      <p style={{ color: "#6b7c93", lineHeight: 1.6 }}>
        The backend is running. This is an API server — the frontend
        (<code>index.html</code>) is served separately and calls these
        endpoints.
      </p>
      <ul style={{ lineHeight: 2 }}>
        <li><code>GET /api/hello</code></li>
        <li><code>GET /api/stations</code></li>
        <li><code>POST /api/login</code></li>
        <li><code>PATCH /api/stations/:id/prices</code> <em>(auth)</em></li>
        <li><code>PATCH /api/stations/:id/availability</code> <em>(auth)</em></li>
      </ul>
      <p style={{ marginTop: "1.5rem" }}>
        <a href="/admin" style={{ color: "#0b3b5c", fontWeight: 600 }}>Admin Dashboard &rarr;</a>
      </p>
    </main>
  );
}
