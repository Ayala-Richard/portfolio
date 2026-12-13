import SectionTitle from "@/components/SectionTitle";
import ProjectList from "@/components/ProjectList";
import projects from "@/data/projects";

export default function ProjectsPage() {
  return (
    <div>
      <SectionTitle
        title="Projects"
        subtitle="Things I have built and worked on"
      />
      <ProjectList projects={projects} />
    </div>
  );
}