export default function Footer() {
  return (
    <footer className="border-t border-gray-500/30">
      <div className="mx-auto max-w-5xl px-4 py-6 text-center text-sm opacity-70">
        © {new Date().getFullYear()} Richard Ayala. Built with Next.js and
        Tailwind CSS.
      </div>
    </footer>
  );
}