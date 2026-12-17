import { label, ORDER } from "@/lib/catalog";

type Props = { value: string[]; onChange: (v: string[]) => void; invalid?: boolean; describedBy?: string };

/** Caixas de seleção com todos os tipos de produto do catálogo. */
export default function ProductChecks({ value, onChange, invalid, describedBy }: Props) {
  return (
    <div className="checks" aria-invalid={invalid || undefined} aria-describedby={describedBy}>
      {ORDER.map((k) => (
        <label key={k}>
          <input type="checkbox" checked={value.includes(k)}
            onChange={(e) => onChange(e.target.checked ? [...value, k] : value.filter((x) => x !== k))} />
          {label(k)}
        </label>
      ))}
    </div>
  );
}
