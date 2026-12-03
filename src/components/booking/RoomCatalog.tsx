import { SearchX, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { cn } from "@/lib/utils"
import type { Room } from "@/lib/availability"
import { StatusBadge } from "./StatusBadge"

type Props = { rooms: Room[]; selectedId: string; error?: string; onSelect: (id: string) => void; onClearFilters: () => void }

export function RoomCatalog({ rooms, selectedId, error, onSelect, onClearFilters }: Props) {
  // F4: explicit empty state instead of an empty list.
  if (rooms.length === 0)
    return (
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon"><SearchX /></EmptyMedia>
          <EmptyTitle>No rooms match your requirements</EmptyTitle>
          <EmptyDescription>Try fewer attendees or less equipment.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" onClick={onClearFilters}>Clear filters</Button>
        </EmptyContent>
      </Empty>
    )

  return (
    <section aria-label="Matching rooms" className="flex flex-col gap-2">
      <p className="text-sm font-medium">
        {rooms.length} matching room{rooms.length === 1 ? "" : "s"} — select one
      </p>
      {error && <p className="text-xs text-destructive">{error}</p>}
      <ul className="grid gap-2 sm:grid-cols-2">
        {rooms.map((room) => (
          <li key={room.id}>
            <button
              type="button"
              aria-pressed={room.id === selectedId}
              onClick={() => onSelect(room.id)}
              className={cn(
                "flex h-full w-full flex-col gap-2 rounded-lg border bg-card p-3 text-left transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
                room.id === selectedId && "border-primary ring-1 ring-primary"
              )}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="text-sm font-medium">{room.name}</span>
                <StatusBadge room={room} className="text-[10px]" />
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="size-3" /> {room.capacity} seats · {room.building}
              </span>
              <span className="flex flex-wrap gap-1">
                {room.equipment.map((item) => (
                  <Badge key={item} variant="outline" className="text-[10px] font-normal">{item}</Badge>
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
