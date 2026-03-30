import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const STATUS_COLORS = {
  applied:      "#3b82f6",
  interviewing: "#eab308",
  rejected:     "#ef4444",
  offer:        "#22c55e",
};

export default function Dashboard({ session }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    const loadApplications = async () => {
      const { data, error } = await supabase
        .from("applications")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false });
      if (!error) setApplications(data);
      setLoading(false);
    };
    loadApplications();
  }, []);

  const deleteApplication = async (e, id) => {
    e.stopPropagation();
    const { error } = await supabase.from("applications").delete().eq("id", id);
    if (!error) setApplications(apps => apps.filter(a => a.id !== id));
  };

  const filtered = filter === "all" ? applications : applications.filter(a => a.status === filter);

  // Chart data
  const statusCounts = ["applied", "interviewing", "rejected", "offer"].map(status => ({
    name: status,
    value: applications.filter(a => a.status === status).length,
  })).filter(d => d.value > 0);

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <Navbar session={session} />

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {["applied", "interviewing", "offer", "rejected"].map(status => (
            <div key={status} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">{status}</p>
              <p className="text-2xl font-bold text-white">
                {applications.filter(a => a.status === status).length}
              </p>
            </div>
          ))}
        </div>

        <div className="flex gap-6">
          {/* Applications table */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-4">
              <div className="flex gap-2">
                {["all", "applied", "interviewing", "offer", "rejected"].map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`text-xs px-3 py-1.5 rounded-full capitalize transition-colors cursor-pointer ${
                      filter === f
                        ? "bg-blue-600 text-white"
                        : "bg-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button
                onClick={() => navigate("/add")}
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                + Add Application
              </button>
            </div>

            {loading ? (
              <p className="text-zinc-500 text-sm">Loading...</p>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 text-zinc-600">
                <p className="text-lg mb-2">No applications yet</p>
                <p className="text-sm">Click "Add Application" to get started</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {filtered.map(app => (
                  <div
                    key={app.id}
                    onClick={() => navigate(`/edit/${app.id}`)}
                    className="bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-xl p-4 cursor-pointer transition-colors flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-white font-medium">{app.company}</p>
                        <p className="text-zinc-400 text-sm">{app.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <StatusBadge status={app.status} />
                      <span className="text-zinc-600 text-xs">{formatDate(app.date_applied)}</span>
                      <button
                        onClick={e => deleteApplication(e, app.id)}
                        className="text-zinc-600 hover:text-red-400 transition-colors text-sm cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Chart */}
          {applications.length > 0 && (
            <div className="w-56 bg-zinc-900 border border-zinc-800 rounded-xl p-4 h-fit">
              <p className="text-zinc-400 text-xs uppercase tracking-wider mb-4">Pipeline</p>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={statusCounts} dataKey="value" cx="50%" cy="50%" outerRadius={60}>
                    {statusCounts.map(entry => (
                      <Cell key={entry.name} fill={STATUS_COLORS[entry.name]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: "#18181b", border: "1px solid #3f3f46", borderRadius: "8px" }}
                    labelStyle={{ color: "#fff" }}
                    itemStyle={{ color: "#a1a1aa" }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-1 mt-2">
                {statusCounts.map(entry => (
                  <div key={entry.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: STATUS_COLORS[entry.name] }} />
                      <span className="text-zinc-400 text-xs capitalize">{entry.name}</span>
                    </div>
                    <span className="text-zinc-400 text-xs">{entry.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}