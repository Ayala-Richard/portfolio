// Reusable section with a heading line, used for every part of the resume
export default function ResumeSection({ title, children }) {
  return (
    <section className="mt-8">
      <h2 className="border-b border-gray-500/40 pb-1 text-sm font-bold uppercase tracking-widest">
        {title}
      </h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}