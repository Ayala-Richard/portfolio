// One reusable card: all data arrives through props
export default function ProjectCard({
  title,
  description,
  techStack,
  githubUrl,
  liveUrl,
}) {
  return (
    <article className="flex flex-col rounded-lg border border-gray-500/30 p-5">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 flex-1 text-sm opacity-80">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {techStack.map((tech) => (
          <li
            key={tech}
            className="rounded bg-blue-600/10 px-2 py-0.5 text-xs text-blue-500"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex gap-4 text-sm font-semibold text-blue-500">
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
        )}
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Live Site
          </a>
        )}
      </div>
    </article>
  );
}