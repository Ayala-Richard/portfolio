// Reusable form field: label, input or textarea, and an optional error message
export default function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  multiline = false,
}) {
  const inputClass = `w-full rounded-lg border bg-transparent px-3 py-2 ${
    error ? "border-red-500" : "border-gray-500/40"
  }`;

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={name}
          name={name}
          rows={5}
          value={value}
          onChange={onChange}
          className={inputClass}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className={inputClass}
        />
      )}
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}