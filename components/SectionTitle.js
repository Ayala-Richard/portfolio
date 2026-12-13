// Reusable heading with an optional subtitle, used on every page
export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-8">
      <h2 className="text-3xl font-bold">{title}</h2>
      {subtitle && <p className="mt-2 opacity-70">{subtitle}</p>}
    </div>
  );
}