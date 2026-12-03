import { useState } from "react"

import { AppHeader } from "@/components/booking/AppHeader"
import { AvailabilityForm, type FormErrors, type Interval, type TimeInputs } from "@/components/booking/AvailabilityForm"
import { BookingRules } from "@/components/booking/BookingRules"
import { RoomCatalog } from "@/components/booking/RoomCatalog"
import { RoomFilters } from "@/components/booking/RoomFilters"
import { RoomDetails, RoomSchedule } from "@/components/booking/RoomSchedule"
import { DEMO_NOW_MIN, ROOMS } from "@/data/rooms"
import { checkAvailability, type Equipment, type Room } from "@/lib/availability"
import { filterRooms, parseAttendees } from "@/lib/filters"
import { parseTimeField } from "@/lib/time"

const EMPTY_TIMES: TimeInputs = { start: "", end: "" }

// App only wires state together; rules live in src/lib, data in src/data, UI in components/booking.
export default function App({ rooms = ROOMS, now = DEMO_NOW_MIN }: { rooms?: Room[]; now?: number }) {
  const [roomId, setRoomId] = useState("")
  const [times, setTimes] = useState<TimeInputs>(EMPTY_TIMES)
  const [checked, setChecked] = useState<Interval | null>(null)
  const [errors, setErrors] = useState<FormErrors>({})
  const [attendeesText, setAttendeesText] = useState("")
  const [equipment, setEquipment] = useState<Equipment[]>([])

  const attendees = parseAttendees(attendeesText)
  const visibleRooms = filterRooms(rooms, { attendees: attendees.value, equipment })
  // Looked up among visible rooms only: a room hidden by the filters is no longer selected.
  const selectedRoom = visibleRooms.find((r) => r.id === roomId) ?? null
  // Derived, not stored: switching rooms re-runs the check on the new room's own bookings (F5).
  const result = selectedRoom && checked ? checkAvailability(selectedRoom, checked.startMin, checked.endMin, now) : null

  function selectRoom(id: string) {
    setRoomId(id)
    setErrors((e) => ({ ...e, room: undefined }))
  }

  function changeTime(field: keyof TimeInputs, value: string) {
    setTimes((t) => ({ ...t, [field]: value }))
    setChecked(null)
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function toggleEquipment(item: Equipment, on: boolean) {
    setEquipment((list) => (on ? [...list, item] : list.filter((x) => x !== item)))
  }

  function clearFilters() {
    setAttendeesText("")
    setEquipment([])
  }

  function handleCheck() {
    const start = parseTimeField(times.start, "a start", "09:00")
    const end = parseTimeField(times.end, "an end", "10:30")
    setErrors({ room: selectedRoom ? undefined : "Please select a room.", start: start.error, end: end.error })
    setChecked(start.value !== undefined && end.value !== undefined ? { startMin: start.value, endMin: end.value } : null)
  }

  function handleReset() {
    setRoomId("")
    setTimes(EMPTY_TIMES)
    setChecked(null)
    setErrors({})
    clearFilters()
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader now={now} />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="flex flex-col gap-4 lg:col-span-3">
            <RoomFilters
              attendees={attendeesText}
              attendeesError={attendees.error}
              equipment={equipment}
              onAttendeesChange={setAttendeesText}
              onEquipmentToggle={toggleEquipment}
            />
            <RoomCatalog
              rooms={visibleRooms}
              selectedId={selectedRoom?.id ?? ""}
              error={errors.room}
              onSelect={selectRoom}
              onClearFilters={clearFilters}
            />
            <AvailabilityForm
              times={times}
              errors={errors}
              now={now}
              roomName={selectedRoom?.name}
              checked={checked}
              result={result}
              roomId={selectedRoom?.id ?? ""}
              onTimeChange={changeTime}
              onCheck={handleCheck}
              onReset={handleReset}
            />
            {selectedRoom && <RoomDetails room={selectedRoom} />}
          </div>
          <div className="flex flex-col gap-4 lg:col-span-2">
            <RoomSchedule room={selectedRoom} />
            <BookingRules />
          </div>
        </div>
      </main>
    </div>
  )
}
