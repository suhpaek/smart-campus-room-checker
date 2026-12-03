import { CheckCircle2, XCircle } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { CheckResult } from "@/lib/availability"
import { minutesToTime } from "@/lib/time"

type Props = { result: CheckResult; roomName: string; startMin: number; endMin: number }

export function ResultBanner({ result, roomName, startMin, endMin }: Props) {
  const available = result.status === "available"
  return (
    <Alert variant={available ? "default" : "destructive"} role="status">
      {available ? <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" /> : <XCircle className="size-4" />}
      <AlertTitle>{available ? "Available" : "Unavailable"}</AlertTitle>
      <AlertDescription>
        {result.status === "available"
          ? `${roomName} is free from ${minutesToTime(startMin)} to ${minutesToTime(endMin)}.`
          : result.reason}
      </AlertDescription>
    </Alert>
  )
}
