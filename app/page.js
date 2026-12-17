import LinkButton from "@/components/LinkButton";

export default function HomePage() {
  return (
    <section className="flex flex-col items-center gap-6 py-12 text-center md:flex-row md:gap-12 md:text-left">
      {/* Avatar: initials for now, swap for a real photo later */}
      <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full bg-blue-600 text-5xl font-bold text-white md:h-56 md:w-56 md:text-6xl">
        RA
      </div>

      <div>
        <p className="text-sm uppercase tracking-widest opacity-70">
          Hello, I&apos;m
        </p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl">Richard Ayala</h1>
        <h2 className="mt-2 text-xl text-blue-500 sm:text-2xl">
          Aspiring Cybersecurity IT Professional
        </h2>
        <p className="mt-4 max-w-xl opacity-80">
          I build simple, responsive websites with Next.js and Tailwind CSS.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
          <LinkButton href="/projects">View Projects</LinkButton>
          <LinkButton href="/contact" variant="outline">
            Contact Me
          </LinkButton>
        </div>
      </div>
    </section>
  );
}