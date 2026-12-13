import Link from "next/link";

// Reusable button-style link. "primary" is filled, anything else is outlined.
export default function LinkButton({ href, children, variant = "primary" }) {
  const base = "rounded-lg px-5 py-2.5 text-sm font-semibold transition";
  const styles =
    variant === "primary"
      ? "bg-blue-600 text-white hover:bg-blue-700"
      : "border border-gray-500/50 hover:bg-gray-500/10";

  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}