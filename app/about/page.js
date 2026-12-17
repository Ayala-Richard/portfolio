import LinkButton from "@/components/LinkButton";
import SectionTitle from "@/components/SectionTitle";
import SkillBadge from "@/components/SkillBadge";
import skills from "@/data/skills";

const careerGoals = [
  "Build a strong foundation in cybersecurity and networking",
  "Earn entry-level IT security certifications",
  "Become a responsible and skilled IT professional",
];

// Build a list of unique category names from the skills data
const categories = [...new Set(skills.map((skill) => skill.category))];

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <section>
        <SectionTitle title="About Me" subtitle="Who I am and what drives me" />
        <p className="max-w-3xl opacity-80">
          I am a dedicated and aspiring IT student with a passion for
          technology, continuous learning, and personal growth. I strive to
          develop my skills, explore new opportunities, and become a
          responsible and skilled professional in the field of Information
          Technology.
        </p>
      </section>

      <section>
        <SectionTitle title="Education" />
        <div className="rounded-lg border border-gray-500/30 p-4">
          <h3 className="font-semibold">BS Information Technology</h3>
          <p className="text-sm opacity-70">
            Holy Cross of Davao College · 2nd Year
          </p>
        </div>
      </section>

      <section>
        <SectionTitle title="Skills" />
        <div className="space-y-6">
          {categories.map((category) => (
            <div key={category}>
              <h3 className="mb-2 font-semibold">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <SkillBadge key={skill.id} name={skill.name} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="Career Goals" />
        <ul className="list-inside list-disc space-y-1 opacity-80">
          {careerGoals.map((goal) => (
            <li key={goal}>{goal}</li>
          ))}
        </ul>
      </section>

      <section>
        <SectionTitle title="Resume" subtitle="View it online or save a copy" />
        <LinkButton href="/resume">View Resume</LinkButton>
      </section>
    </div>
  );
}