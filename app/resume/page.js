import resume from "@/data/resume";
import skills from "@/data/skills";
import projects from "@/data/projects";
import ResumeSection from "@/components/ResumeSection";
import PrintButton from "@/components/PrintButton";

const skillCategories = [...new Set(skills.map((skill) => skill.category))];

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl print:text-black">
      <div className="mb-6">
        <PrintButton />
      </div>

      <header>
        <h1 className="text-3xl font-bold tracking-wide">{resume.name}</h1>
        <p className="mt-1 text-blue-500 print:text-black">{resume.title}</p>
        <p className="mt-1 text-sm opacity-80">
          {resume.location} · {resume.email} ·{" "}
          <a href={resume.github} className="underline">
            GitHub
          </a>
        </p>
      </header>

      <ResumeSection title="Summary">
        <p className="text-sm">{resume.summary}</p>
      </ResumeSection>

      <ResumeSection title="Education">
        {resume.education.map((item) => (
          <div key={item.id}>
            <p className="font-semibold">{item.school}</p>
            <p className="text-sm opacity-80">{item.program}</p>
            <p className="text-sm opacity-60">{item.period}</p>
          </div>
        ))}
      </ResumeSection>

      <ResumeSection title="Projects">
        {projects.map((project) => (
          <div key={project.id}>
            <p className="font-semibold">
              {project.title}{" "}
              <span className="text-sm font-normal opacity-70">
                · {project.techStack.join(", ")}
              </span>
            </p>
            <p className="text-sm opacity-80">{project.description}</p>
          </div>
        ))}
      </ResumeSection>

      <ResumeSection title="Skills">
        {skillCategories.map((category) => (
          <p key={category} className="text-sm">
            <span className="font-semibold">{category}: </span>
            {skills
              .filter((skill) => skill.category === category)
              .map((skill) => skill.name)
              .join(", ")}
          </p>
        ))}
      </ResumeSection>
    </div>
  );
}