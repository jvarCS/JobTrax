import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Navbar({ session }) {
  const navigate = useNavigate();

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <nav className="h-14 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-6 flex-shrink-0">
      <span
        onClick={() => navigate("/dashboard")}
        className="text-white font-semibold cursor-pointer hover:text-blue-400 transition-colors"
      >
        JobTracker
      </span>
      <div className="flex items-center gap-4">
        <span className="text-zinc-500 text-sm">{session?.user?.email}</span>
        <button
          onClick={signOut}
          className="text-zinc-400 hover:text-white text-sm transition-colors cursor-pointer"
        >
          Sign out
        </button>
      </div>
    </nav>
  );
}