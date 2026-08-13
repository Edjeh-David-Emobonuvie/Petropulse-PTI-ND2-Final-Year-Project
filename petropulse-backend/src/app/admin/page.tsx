"use client";

import { useState, useEffect, useCallback } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

interface PriceRequest {
  id: string;
  stationId: string;
  operatorId: string;
  type: string;
  data: Record<string, number | boolean>;
  status: string;
  createdAt: string;
  reviewedAt: string | null;
  reviewedBy: string | null;
  note: string | null;
  station: { id: string; name: string; address: string };
  operator: { id: string; name: string; email: string };
}

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [requests, setRequests] = useState<PriceRequest[]>([]);
  const [activeTab, setActiveTab] = useState<"pending" | "approved" | "rejected">("pending");
  const [loading, setLoading] = useState(false);
  const [reviewNote, setReviewNote] = useState<Record<string, string>>({});

  const fetchRequests = useCallback(async (status: string) => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/requests?status=${status}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setRequests(data.requests || []);
      }
    } catch (err) {
      console.error("Failed to fetch requests", err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) fetchRequests(activeTab);
  }, [token, activeTab, fetchRequests]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch(`${API_BASE}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Login failed");
        return;
      }
      if (data.operator.role !== "admin") {
        setLoginError("Admin access required");
        return;
      }
      setToken(data.token);
    } catch {
      setLoginError("Login failed");
    }
  }

  async function handleReview(id: string, status: "approved" | "rejected") {
    if (!token) return;
    try {
      const res = await fetch(`${API_BASE}/api/admin/requests/${id}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status, note: reviewNote[id] || undefined }),
      });
      if (res.ok) {
        setRequests((prev) => prev.filter((r) => r.id !== id));
        setReviewNote((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }
    } catch (err) {
      console.error("Failed to review request", err);
    }
  }

  if (!token) {
    return (
      <main style={styles.main}>
        <div style={styles.card}>
          <h1 style={styles.title}>PetroPulse Admin</h1>
          <p style={styles.subtitle}>Sign in with an admin account</p>
          <form onSubmit={handleLogin} style={styles.form}>
            <input
              type="email"
              placeholder="Admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
            <button type="submit" style={styles.btnPrimary}>Log In</button>
            {loginError && <p style={styles.error}>{loginError}</p>}
          </form>
        </div>
      </main>
    );
  }

  return (
    <main style={styles.main}>
      <div style={styles.header}>
        <h1 style={{ ...styles.title, marginBottom: 0 }}>Admin Dashboard</h1>
        <button
          onClick={() => { setToken(null); setRequests([]); }}
          style={styles.btnOutline}
        >
          Log Out
        </button>
      </div>

      <div style={styles.tabs}>
        {(["pending", "approved", "rejected"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              ...styles.tab,
              ...(activeTab === tab ? styles.tabActive : {}),
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ textAlign: "center", color: "#6b7c93" }}>Loading...</p>
      ) : requests.length === 0 ? (
        <p style={{ textAlign: "center", color: "#6b7c93", padding: "2rem" }}>
          No {activeTab} requests
        </p>
      ) : (
        <div style={styles.list}>
          {requests.map((req) => (
            <div key={req.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <span style={badgeStyle(req.type)}>{req.type}</span>
                <span style={styles.date}>
                  {new Date(req.createdAt).toLocaleString()}
                </span>
              </div>
              <h3 style={styles.stationName}>{req.station.name}</h3>
              <p style={styles.address}>{req.station.address}</p>
              <p style={styles.operator}>
                Submitted by: <strong>{req.operator.name}</strong> ({req.operator.email})
              </p>
              <div style={styles.dataBox}>
                {Object.entries(req.data).map(([key, val]) => (
                  <div key={key} style={styles.dataRow}>
                    <span style={styles.dataKey}>{key}</span>
                    <span style={styles.dataVal}>{typeof val === "boolean" ? (val ? "Available" : "Out of stock") : `₦${val}`}</span>
                  </div>
                ))}
              </div>
              {activeTab === "pending" && (
                <div style={styles.actions}>
                  <input
                    type="text"
                    placeholder="Optional note..."
                    value={reviewNote[req.id] || ""}
                    onChange={(e) =>
                      setReviewNote((prev) => ({ ...prev, [req.id]: e.target.value }))
                    }
                    style={styles.noteInput}
                  />
                  <button
                    onClick={() => handleReview(req.id, "approved")}
                    style={styles.btnApprove}
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReview(req.id, "rejected")}
                    style={styles.btnReject}
                  >
                    Reject
                  </button>
                </div>
              )}
              {req.note && (
                <p style={styles.reviewNote}>Admin note: {req.note}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

function badgeStyle(type: string): React.CSSProperties {
  return {
    display: "inline-block",
    padding: "0.2rem 0.6rem",
    borderRadius: 6,
    fontSize: "0.75rem",
    fontWeight: 600,
    background: type === "price" ? "#e8f4fd" : "#e8fdf0",
    color: type === "price" ? "#0b3b5c" : "#27ae60",
  };
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    maxWidth: 800,
    margin: "0 auto",
    padding: "2rem 1rem",
    minHeight: "100vh",
    background: "#f4f7fc",
    color: "#1a2634",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1.5rem",
  },
  title: {
    fontSize: "1.75rem",
    fontWeight: 800,
    marginBottom: "0.5rem",
  },
  subtitle: {
    color: "#6b7c93",
    marginBottom: "1.5rem",
  },
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: "1.25rem",
    marginBottom: "1rem",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.5rem",
  },
  form: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.75rem",
  },
  input: {
    padding: "0.75rem 1rem",
    borderRadius: 8,
    border: "1px solid #e1e8f0",
    fontSize: "1rem",
    outline: "none",
  },
  btnPrimary: {
    padding: "0.75rem",
    borderRadius: 8,
    border: "none",
    background: "#0b3b5c",
    color: "#fff",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
  },
  btnOutline: {
    padding: "0.5rem 1rem",
    borderRadius: 8,
    border: "1px solid #e1e8f0",
    background: "transparent",
    color: "#6b7c93",
    cursor: "pointer",
    fontSize: "0.875rem",
  },
  error: {
    color: "#e74c3c",
    fontSize: "0.875rem",
  },
  tabs: {
    display: "flex",
    gap: "0.5rem",
    marginBottom: "1.5rem",
  },
  tab: {
    flex: 1,
    padding: "0.6rem",
    borderRadius: 8,
    border: "1px solid #e1e8f0",
    background: "#fff",
    color: "#6b7c93",
    cursor: "pointer",
    fontWeight: 500,
    fontSize: "0.875rem",
  },
  tabActive: {
    background: "#0b3b5c",
    color: "#fff",
    borderColor: "#0b3b5c",
  },
  list: {
    display: "flex",
    flexDirection: "column" as const,
  },
  date: {
    fontSize: "0.75rem",
    color: "#6b7c93",
  },
  stationName: {
    fontSize: "1.1rem",
    fontWeight: 600,
    marginBottom: "0.25rem",
  },
  address: {
    fontSize: "0.875rem",
    color: "#6b7c93",
    marginBottom: "0.25rem",
  },
  operator: {
    fontSize: "0.875rem",
    color: "#6b7c93",
    marginBottom: "0.75rem",
  },
  dataBox: {
    background: "#f4f7fc",
    borderRadius: 8,
    padding: "0.75rem",
    marginBottom: "0.75rem",
  },
  dataRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "0.25rem 0",
  },
  dataKey: {
    fontWeight: 600,
    fontSize: "0.875rem",
  },
  dataVal: {
    fontSize: "0.875rem",
  },
  actions: {
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
    flexWrap: "wrap" as const,
  },
  noteInput: {
    flex: 1,
    minWidth: 150,
    padding: "0.5rem 0.75rem",
    borderRadius: 8,
    border: "1px solid #e1e8f0",
    fontSize: "0.875rem",
    outline: "none",
  },
  btnApprove: {
    padding: "0.5rem 1rem",
    borderRadius: 8,
    border: "none",
    background: "#27ae60",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: "0.875rem",
  },
  btnReject: {
    padding: "0.5rem 1rem",
    borderRadius: 8,
    border: "none",
    background: "#e74c3c",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: "0.875rem",
  },
  reviewNote: {
    marginTop: "0.5rem",
    fontSize: "0.8rem",
    color: "#6b7c93",
    fontStyle: "italic",
  },
};
