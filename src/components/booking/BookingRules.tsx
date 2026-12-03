import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { MAX_DURATION_MIN } from "@/lib/availability"

// Rule text is built from the same constant the logic uses.
const RULES = [
  "Times use 24-hour format within a single day.",
  "Start time must be after the current time.",
  `Maximum duration is ${MAX_DURATION_MIN} minutes per booking.`,
  "Bookings that touch (share an endpoint) are allowed.",
  "Availability checks do not modify existing bookings.",
  "Only rooms with enough capacity and ALL selected equipment are listed.",
  "Blocked rooms are never reported as available.",
]

export function BookingRules() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Booking Rules</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
          {RULES.map((rule) => (
            <li key={rule} className="flex items-start gap-2">
              <span className="mt-0.5 size-1.5 shrink-0 translate-y-1.5 rounded-full bg-muted-foreground/50" />
              {rule}
            </li>
          ))}
        </ul>
        <Separator className="my-4" />
        <p className="text-xs text-muted-foreground">All data is fictional sample data for demonstration only.</p>
      </CardContent>
    </Card>
  )
}
