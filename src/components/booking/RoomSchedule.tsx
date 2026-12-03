import { Clock, MapPin, XCircle } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { blockedReasonOf, type Room } from "@/lib/availability"
import { minutesToTime } from "@/lib/time"
import { StatusBadge } from "./StatusBadge"

export function RoomDetails({ room }: { room: Room }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base">{room.name}</CardTitle>
            <CardDescription className="mt-0.5 flex items-center gap-1">
              <MapPin className="size-3" />
              {room.building} · Capacity: {room.capacity}
            </CardDescription>
          </div>
          <StatusBadge room={room} />
        </div>
      </CardHeader>
      {room.blocked && (
        <CardContent>
          <Alert variant="destructive">
            <XCircle className="size-4" />
            <AlertTitle>Room Blocked</AlertTitle>
            <AlertDescription>{blockedReasonOf(room)}</AlertDescription>
          </Alert>
        </CardContent>
      )}
    </Card>
  )
}

export function RoomSchedule({ room }: { room: Room | null }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{room ? "Today's Schedule" : "Select a room"}</CardTitle>
        {room && <CardDescription>{room.name}</CardDescription>}
      </CardHeader>
      <CardContent>
        {!room ? (
          <p className="text-sm text-muted-foreground">Choose a room to see its existing bookings.</p>
        ) : room.bookings.length === 0 ? (
          <p className="text-sm text-muted-foreground">No bookings today.</p>
        ) : (
          <div className="flex flex-col divide-y divide-border">
            {[...room.bookings]
              .sort((a, b) => a.start - b.start)
              .map((b) => (
                <div key={`${b.start}-${b.label}`} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                    <Clock className="size-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{b.label}</p>
                    <p className="text-xs text-muted-foreground">
                      {minutesToTime(b.start)} – {minutesToTime(b.end)}
                      <span className="ml-1 text-muted-foreground/70">({b.end - b.start} min)</span>
                    </p>
                  </div>
                </div>
              ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
