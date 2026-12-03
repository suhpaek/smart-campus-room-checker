import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { EQUIPMENT, type Equipment } from "@/lib/availability"

type Props = {
  attendees: string
  attendeesError?: string
  equipment: Equipment[]
  onAttendeesChange: (value: string) => void
  onEquipmentToggle: (item: Equipment, on: boolean) => void
}

export function RoomFilters({ attendees, attendeesError, equipment, onAttendeesChange, onEquipmentToggle }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Find a Room</CardTitle>
        <CardDescription>Only rooms that meet every requirement are listed.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="attendees">Attendees</Label>
          <Input
            id="attendees"
            inputMode="numeric"
            placeholder="Any"
            value={attendees}
            onChange={(e) => onAttendeesChange(e.target.value)}
            aria-invalid={!!attendeesError}
            className="sm:max-w-40"
          />
          {attendeesError && <p className="text-xs text-destructive">{attendeesError}</p>}
        </div>
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium">Required equipment</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {EQUIPMENT.map((item) => {
              const id = `eq-${item.replace(/\s+/g, "-").toLowerCase()}`
              return (
                <div key={item} className="flex items-center gap-2">
                  <Checkbox id={id} checked={equipment.includes(item)} onCheckedChange={(v) => onEquipmentToggle(item, v === true)} />
                  <Label htmlFor={id} className="font-normal">{item}</Label>
                </div>
              )
            })}
          </div>
        </fieldset>
      </CardContent>
    </Card>
  )
}
