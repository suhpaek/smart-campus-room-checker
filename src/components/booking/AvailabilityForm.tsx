import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MAX_DURATION_MIN, type CheckResult } from "@/lib/availability"
import { minutesToTime } from "@/lib/time"
import { ResultBanner } from "./ResultBanner"
import { ExplainPanel } from "./ExplainPanel"
import { TimeField } from "./TimeField"

export type TimeInputs = { start: string; end: string }
export type FormErrors = { room?: string; start?: string; end?: string }
export type Interval = { startMin: number; endMin: number }

type Props = {
  times: TimeInputs
  errors: FormErrors
  now: number
  roomName?: string
  checked: Interval | null
  result: CheckResult | null
  roomId: string
  onTimeChange: (field: keyof TimeInputs, value: string) => void
  onCheck: () => void
  onReset: () => void
}

export function AvailabilityForm({ times, errors, now, roomName, checked, result, roomId, onTimeChange, onCheck, onReset }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Check Availability</CardTitle>
        <CardDescription>Enter a proposed time interval for the selected room.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-4">
          <TimeField id="start-time" label="Start Time" value={times.start} error={errors.start} onChange={(v) => onTimeChange("start", v)} />
          <TimeField id="end-time" label="End Time" value={times.end} error={errors.end} onChange={(v) => onTimeChange("end", v)} />
        </div>
        <p className="text-xs text-muted-foreground">
          Use 24-hour format (e.g. 09:00 – 10:30). Max booking: {MAX_DURATION_MIN} minutes. Must start after {minutesToTime(now)}.
        </p>
        {result && checked && roomName && (
          <ResultBanner result={result} roomName={roomName} startMin={checked.startMin} endMin={checked.endMin} />
        )}
        {result && checked && roomId && (
          <ExplainPanel
            result={result}
            roomId={roomId}
            startMin={checked.startMin}
            endMin={checked.endMin}
          />
        )}
        <div className="flex gap-2">
          <Button onClick={onCheck} className="flex-1">Check Availability</Button>
          <Button variant="outline" onClick={onReset}>Reset</Button>
        </div>
      </CardContent>
    </Card>
  )
}
