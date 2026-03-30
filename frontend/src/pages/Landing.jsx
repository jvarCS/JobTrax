import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Landing() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    setError("");
    setLoading(true);
    let result;
    if (isSignUp) {
      result = await supabase.auth.signUp({ email, password });
    } else {
      result = await supabase.auth.signInWithPassword({ email, password });
    }
    if (result.error) setError(result.error.message);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left */}
      <div className="flex-1 flex flex-col justify-center px-20 bg-zinc-950">
        <h1 className="text-6xl font-bold text-white mb-4">JobTracker</h1>
        <p className="text-zinc-400 text-lg leading-relaxed max-w-md">
          Track every application, interview, and offer in one place.
          Forward emails to auto-update your pipeline.
        </p>
      </div>

      {/* Right */}
      <div className="w-[420px] flex items-center justify-center bg-zinc-900">
        <div className="w-80 flex flex-col gap-4">
          <h2 className="text-2xl font-semibold text-white mb-2">
            {isSignUp ? "Create account" : "Sign in"}
          </h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleAuth()}
            className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-blue-500 transition-colors"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleAuth()}
            className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-blue-500 transition-colors"
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            onClick={handleAuth}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium py-3 rounded-lg text-sm transition-colors cursor-pointer"
          >
            {loading ? "..." : isSignUp ? "Sign Up" : "Sign In"}
          </button>

          <p className="text-zinc-500 text-sm text-center">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}
            <span
              onClick={() => { setIsSignUp(!isSignUp); setError(""); }}
              className="text-blue-400 cursor-pointer ml-1 hover:text-blue-300"
            >
              {isSignUp ? "Sign in" : "Sign up"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}