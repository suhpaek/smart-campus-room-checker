import { useState } from "react"
import { Bot, Loader2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { CheckResult } from "@/lib/availability"
import {
  ExplainValidationError,
  explainAvailability,
} from "@/lib/explainAvailability"
import { ROOMS } from "@/data/rooms"

const FALLBACK_MESSAGE = "Explanation unavailable — see availability status above."

type Phase = "idle" | "loading" | "shown" | "error"

export function ExplainPanel({ result, roomId, startMin, endMin }: {
  result: CheckResult
  roomId: string
  startMin: number
  endMin: number
}) {
  const [phase, setPhase] = useState<Phase>("idle")
  const [explanation, setExplanation] = useState("")

  async function handleExplain() {
    setPhase("loading")
    try {
      const room = ROOMS.find((r) => r.id === roomId)
      if (!room) throw new ExplainValidationError("Missing room.")
      const conflict = result.status === "error" && result.reasonCode === "overlap"
        ? room.bookings.find((b) => b.start < endMin && b.end > startMin)
        : undefined
      const { explanation } = await explainAvailability({
        roomName: room.name,
        startMin,
        endMin,
        isAvailable: result.status === "available",
        reasonCode: result.reasonCode,
        conflictLabel: conflict?.label,
        conflictStart: conflict?.start,
        conflictEnd: conflict?.end,
      })
      setExplanation(explanation)
      setPhase("shown")
    } catch {
      setExplanation(FALLBACK_MESSAGE)
      setPhase("error")
    }
  }

  if (phase !== "idle" && phase !== "loading")
    return (
      <div className="mt-3 flex items-start gap-2 rounded-md border bg-muted/40 px-3 py-2 text-sm" data-testid="ai-explanation">
        <Bot className="mt-0.5 size-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden />
        <div className="flex flex-col gap-1">
          <Badge variant="outline" className="w-fit text-sky-700 dark:text-sky-300 border-sky-300 dark:border-sky-700">
            AI-generated
          </Badge>
          <p className="leading-relaxed">{explanation}</p>
        </div>
      </div>
    )

  return (
    <div className="mt-3">
      <Button variant="outline" size="sm" onClick={handleExplain} disabled={phase === "loading"}>
        {phase === "loading" ? <Loader2 className="animate-spin" /> : <Bot />}
        {phase === "loading" ? "Explaining…" : "Explain availability"}
      </Button>
      {phase === "loading" && (
        <p className="sr-only" role="status">Generating explanation</p>
      )}
    </div>
  )
}
