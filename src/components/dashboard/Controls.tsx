import { Input } from "@/components/ui/input";

export function Search({ onChange }: { onChange: (value: string) => void }) {
  return <Input aria-label="Search" placeholder="Search" className="max-w-xs" onChange={(event) => onChange(event.target.value)} />;
}

export function Select({ label, options, onChange }: { label: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <select aria-label={label} className="h-9 rounded-md border bg-card px-3 text-sm" onChange={(event) => onChange(event.target.value)}>
      <option value="">{label}</option>
      {options.map((option) => <option key={option}>{option}</option>)}
    </select>
  );
}
