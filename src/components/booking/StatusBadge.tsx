import { Badge } from "@/components/ui/badge"
import type { Room } from "@/lib/availability"

// One place that decides how a room's blocked/active status looks.
export function StatusBadge({ room, className }: { room: Room; className?: string }) {
  return room.blocked ? (
    <Badge variant="destructive" className={className}>Blocked</Badge>
  ) : (
    <Badge variant="secondary" className={className}>Active</Badge>
  )
}
