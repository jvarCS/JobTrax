const colors = {
  applied:      "bg-blue-500/10 text-blue-400 border border-blue-500/20",
  interviewing: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
  rejected:     "bg-red-500/10 text-red-400 border border-red-500/20",
  offer:        "bg-green-500/10 text-green-400 border border-green-500/20",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${colors[status] || colors.applied}`}>
      {status}
    </span>
  );
}