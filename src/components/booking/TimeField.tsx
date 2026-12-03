import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Props = {
  id: string
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
}

// Shared label + input + error block, used for both start and end time.
export function TimeField({ id, label, value, error, onChange }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        placeholder="HH:MM"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        maxLength={5}
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
