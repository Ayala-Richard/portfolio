// Small pill that shows one skill name, data comes in through props
export default function SkillBadge({ name }) {
  return (
    <span className="rounded-full border border-gray-500/40 px-3 py-1 text-sm">
      {name}
    </span>
  );
}