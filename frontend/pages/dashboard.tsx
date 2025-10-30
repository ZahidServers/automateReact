// pages/dashboard.tsx
import ProtectedRoute from "../components/ProtectedRoute";
import { useContext, useEffect, useMemo, useState } from "react";
import AuthContext from "../src/context/AuthContext";
import API from "../src/services/api";
import dayjs from "dayjs";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Doughnut, Bar, Pie, PolarArea } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend
);

type Note = { _id?: string; title?: string; body?: string; createdAt?: string; visibility?: string };

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [notes, setNotes] = useState<Note[]>([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [newNote, setNewNote] = useState({ title: "", body: "", visibility: "private" });

  const fetchNotes = async (query = "") => {
    setLoading(true);
    try {
      const res = await API.get(`/notes${query ? "?q=" + encodeURIComponent(query) : ""}`);
      setNotes(res.data || []);
    } catch (e) {
      console.warn("fetch notes err", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (e: any) => {
    e.preventDefault();
    if (!newNote.title.trim()) return alert("Title required");
    try {
      await API.post("/notes", newNote);
      setNewNote({ title: "", body: "", visibility: "private" });
      fetchNotes(q);
    } catch (err: any) {
      alert(err?.response?.data?.message || "Add failed");
    }
  };

  const deleteNote = async (id?: string) => {
    if (!id) return;
    if (!confirm("Delete this item?")) return;
    try {
      await API.delete(`/notes/${id}`);
      fetchNotes(q);
    } catch (e) {
      console.warn(e);
    }
  };

  // === Derived datasets (memoized) ===
  // 1) 7-day line chart (existing)
  const lineData = useMemo(() => {
    const days = Array.from({ length: 7 }).map((_, i) => dayjs().subtract(6 - i, "day"));
    const labels = days.map((d) => d.format("DD MMM"));
    const counts = days.map((d) => notes.filter((n) => dayjs(n.createdAt).isSame(d, "day")).length);
    return {
      labels,
      datasets: [
        {
          label: "Items created",
          data: counts,
          fill: true,
          tension: 0.3,
          borderColor: "#ef4444",
          backgroundColor: "rgba(239,68,68,0.12)",
        },
      ],
    };
  }, [notes]);

  // 2) Doughnut: visibility distribution
  const doughnutData = useMemo(() => {
    const publicCount = notes.filter((n) => (n.visibility || "private") === "public").length;
    const privateCount = notes.length - publicCount;
    return {
      labels: ["Public", "Private"],
      datasets: [
        {
          data: [publicCount, privateCount],
          backgroundColor: ["#10b981", "#6366f1"],
          hoverBackgroundColor: ["#059669", "#4f46e5"],
        },
      ],
    };
  }, [notes]);

  // 3) Bar: weekday distribution (Mon..Sun)
  const barData = useMemo(() => {
    const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const counts = weekdayLabels.map((_, idx) =>
      notes.filter((n) => dayjs(n.createdAt).day() === idx).length
    );
    return {
      labels: weekdayLabels,
      datasets: [
        {
          label: "By weekday",
          data: counts,
          backgroundColor: "#3b82f6",
        },
      ],
    };
  }, [notes]);

  // 4) Pie: hour buckets (0-3,4-7,...20-23)
  const pieData = useMemo(() => {
    const buckets = [
      { label: "00–03", start: 0, end: 3 },
      { label: "04–07", start: 4, end: 7 },
      { label: "08–11", start: 8, end: 11 },
      { label: "12–15", start: 12, end: 15 },
      { label: "16–19", start: 16, end: 19 },
      { label: "20–23", start: 20, end: 23 },
    ];
    const counts = buckets.map((b) =>
      notes.filter((n) => {
        const h = dayjs(n.createdAt).hour();
        return h >= b.start && h <= b.end;
      }).length
    );
    return {
      labels: buckets.map((b) => b.label),
      datasets: [
        {
          data: counts,
          backgroundColor: ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#06b6d4"],
        },
      ],
    };
  }, [notes]);

  // 5) Polar area: title length buckets
  const polarData = useMemo(() => {
    const buckets = [
      { label: "Very short (0-10)", min: 0, max: 10 },
      { label: "Short (11-30)", min: 11, max: 30 },
      { label: "Medium (31-60)", min: 31, max: 60 },
      { label: "Long (61-120)", min: 61, max: 120 },
      { label: "Very long (121+)", min: 121, max: Infinity },
    ];
    const counts = buckets.map((b) =>
      notes.filter((n) => {
        const len = (n.title || "").trim().length;
        return len >= b.min && len <= b.max;
      }).length
    );
    return {
      labels: buckets.map((b) => b.label),
      datasets: [
        {
          data: counts,
          backgroundColor: ["#ef4444", "#f97316", "#f59e0b", "#84cc16", "#3b82f6"],
        },
      ],
    };
  }, [notes]);

  return (
    <ProtectedRoute>
      <div style={{ paddingTop: 110 }} className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2>Dashboard</h2>
            <small className="text-muted">
              Welcome back, <strong>{user?.name || user?.email}</strong>
            </small>
          </div>
          <div>
            <button className="btn btn-outline-secondary me-2" onClick={() => fetchNotes(q)}>
              Refresh
            </button>
            <button className="btn btn-light" onClick={() => logout()}>
              Logout
            </button>
          </div>
        </div>

        <div className="row g-4">
          {/* left column: create + list */}
          <div className="col-lg-7">
            <div className="card p-3 mb-3">
              <h5 className="mb-3">Create new item</h5>
              <form onSubmit={addNote}>
                <div className="mb-2">
                  <input
                    value={newNote.title}
                    onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                    className="form-control"
                    placeholder="Title"
                  />
                </div>
                <div className="mb-2">
                  <textarea
                    value={newNote.body}
                    onChange={(e) => setNewNote({ ...newNote, body: e.target.value })}
                    className="form-control"
                    placeholder="Details"
                    rows={3}
                  />
                </div>
                <div className="mb-2 d-flex gap-2 align-items-center">
                  <select
                    value={newNote.visibility}
                    onChange={(e) => setNewNote({ ...newNote, visibility: e.target.value })}
                    className="form-select w-auto"
                  >
                    <option value="private">Private</option>
                    <option value="public">Public</option>
                  </select>
                  <button className="btn btn-primary">Add</button>
                </div>
              </form>
            </div>

            <div className="card p-3">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Your Items</h5>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    fetchNotes(q);
                  }}
                >
                  <div className="input-group">
                    <input className="form-control" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title or body" />
                    <button className="btn btn-outline-secondary" onClick={() => fetchNotes(q)}>
                      Search
                    </button>
                  </div>
                </form>
              </div>

              {loading ? (
                <div>Loading…</div>
              ) : (
                <div>
                  {notes.length === 0 ? (
                    <div className="text-muted p-3">No items yet — create one above.</div>
                  ) : (
                    notes.map((n) => (
                      <div key={n._id} className="border rounded p-3 mb-2">
                        <div className="d-flex justify-content-between">
                          <div>
                            <strong>{n.title}</strong>
                            <div className="small text-muted">{dayjs(n.createdAt).format("DD MMM YYYY, HH:mm")}</div>
                          </div>
                          <div>
                            <button className="btn btn-sm btn-outline-danger" onClick={() => deleteNote(n._id)}>
                              Delete
                            </button>
                          </div>
                        </div>
                        <p className="mt-2 mb-0">{n.body}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          {/* right column: charts */}
          <div className="col-lg-5">
            <div className="card p-3 mb-3">
              <h6>Total items</h6>
              <div className="display-6">{notes.length}</div>
              <small className="text-muted">Items created in the last 7 days</small>
            </div>

            <div className="card p-3 mb-3">
              <h6 className="mb-3">Activity (7 days)</h6>
              <Line data={lineData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
            </div>

            <div className="card p-3 mb-3">
              <h6 className="mb-3">Visibility</h6>
              <Doughnut data={doughnutData} options={{ responsive: true, plugins: { legend: { position: "bottom" } } }} />
            </div>

            <div className="card p-3 mb-3">
              <h6 className="mb-3">By weekday</h6>
              <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
            </div>

            <div className="card p-3 mb-3">
              <h6 className="mb-3">By hour (buckets)</h6>
              <Pie data={pieData} options={{ responsive: true, plugins: { legend: { position: "bottom" } } }} />
            </div>

            <div className="card p-3 mb-3">
              <h6 className="mb-3">Title length distribution</h6>
              <PolarArea data={polarData} options={{ responsive: true, plugins: { legend: { position: "right" } } }} />
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
