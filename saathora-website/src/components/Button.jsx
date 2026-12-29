import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

export default function Button({
  children,
  to = "/contact",
  variant = "gold",
}) {
  const styles =
    variant === "gold"
      ? "bg-[#D99A45] text-[#101214] hover:bg-[#E8AD60]"
      : "border border-white/20 text-white hover:border-[#D99A45]";

  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-4 rounded-sm px-6 py-4 text-sm font-bold transition duration-300 hover:-translate-y-1 ${styles}`}
    >
      {children}
      <FiArrowUpRight size={18} />
    </Link>
  );
}