import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import Navbar from "../components/Navbar";

export default function AddApp({ session }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "applied",
    date_applied: new Date().toISOString().split("T")[0],
    notes: "",
    job_url: "",
  });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.company || !form.role) {
      setError("Company and role are required");
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("applications").insert({
      ...form,
      user_id: session.user.id,
    });
    if (error) {
      setError(error.message);
    } else {
      navigate("/dashboard");
    }
    setLoading(false);
  };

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
          <h1 className="text-2xl font-semibold text-white">Add Application</h1>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-zinc-400 text-sm mb-1.5 block">Company *</label>
            <input
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="e.g. Google"
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="text-zinc-400 text-sm mb-1.5 block">Role *</label>
            <input
              name="role"
              value={form.role}
              onChange={handleChange}
              placeholder="e.g. Software Engineer"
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
              placeholder="Any notes about this application..."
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
            {loading ? "Saving..." : "Save Application"}
          </button>
        </div>
      </main>
    </div>
  );
}