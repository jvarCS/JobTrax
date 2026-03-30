import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
import Navbar from "../components/Navbar";

export default function EditApp({ session }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "applied",
    date_applied: "",
    notes: "",
    job_url: "",
  });

  useEffect(() => {
    const loadApplication = async () => {
      const { data, error } = await supabase
        .from("applications")
        .select("*")
        .eq("id", id)
        .single();
      if (error) { navigate("/dashboard"); return; }
      setForm({
        company: data.company,
        role: data.role,
        status: data.status,
        date_applied: data.date_applied,
        notes: data.notes || "",
        job_url: data.job_url || "",
      });
      setFetching(false);
    };
    loadApplication();
  }, [id]);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.company || !form.role) {
      setError("Company and role are required");
      return;
    }
    setLoading(true);
    const { error } = await supabase
      .from("applications")
      .update({ ...form, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (error) {
      setError(error.message);
    } else {
      navigate("/dashboard");
    }
    setLoading(false);
  };

  if (fetching) return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <Navbar session={session} />
      <p className="text-zinc-500 text-sm p-6">Loading...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <Navbar session={session} />
      <main className="flex-1 max-w-xl mx-auto w-full px-6 py-10">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
          >
            ←
          </button>
          <h1 className="text-2xl font-semibold text-white">Edit Application</h1>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-zinc-400 text-sm mb-1.5 block">Company *</label>
            <input
              name="company"
              value={form.company}
              onChange={handleChange}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="text-zinc-400 text-sm mb-1.5 block">Role *</label>
            <input
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="text-zinc-400 text-sm mb-1.5 block">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-blue-500 transition-colors"
            >
              <option value="applied">Applied</option>
              <option value="interviewing">Interviewing</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div>
            <label className="text-zinc-400 text-sm mb-1.5 block">Date Applied</label>
            <input
              type="date"
              name="date_applied"
              value={form.date_applied}
              onChange={handleChange}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="text-zinc-400 text-sm mb-1.5 block">Job URL</label>
            <input
              name="job_url"
              value={form.job_url}
              onChange={handleChange}
              placeholder="https://..."
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="text-zinc-400 text-sm mb-1.5 block">Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={4}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-blue-500 transition-colors resize-none"
            />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium py-3 rounded-lg text-sm transition-colors cursor-pointer mt-2"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </main>
    </div>
  );
}