export default function StatusBadge ({status}){
    const base = "px-2 py-0.5 rounded-full text-xs font-medium capitalize";
    const variants = {
        active: "bg-green-500/20 text-green-400",
    expiring: "bg-orange-500/20 text-orange-400",
    unused: "bg-red-500/20 text-red-400",
    };
    return (
    <span
      className={`${base} ${
        variants[status] || "bg-gray-500/20 text-gray-400"
      }`}
    >
      {status}
    </span>
  );
}
