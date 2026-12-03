// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it } from "vitest"
import { cleanup, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import "@testing-library/jest-dom/vitest"

import App from "./App"
import { ThemeProvider } from "@/components/theme-provider"
import { ROOMS } from "@/data/rooms"

beforeAll(() => {
  // Newer Node versions shadow jsdom's localStorage with an empty global; give ThemeProvider an in-memory one.
  const store = new Map<string, string>()
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) },
  })
  // jsdom has no matchMedia; ThemeProvider reads it once.
  window.matchMedia ??= ((query: string) => ({
    matches: false, media: query, onchange: null,
    addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia
})
afterEach(cleanup)

function setup() {
  const user = userEvent.setup()
  render(<ThemeProvider><App now={8 * 60} /></ThemeProvider>)
  return { user }
}

const roomButtons = () => within(screen.getByRole("region", { name: "Matching rooms" })).getAllByRole("button")

async function check(user: ReturnType<typeof userEvent.setup>, start: string, end: string) {
  await user.type(screen.getByLabelText("Start Time"), start)
  await user.type(screen.getByLabelText("End Time"), end)
  await user.click(screen.getByRole("button", { name: "Check Availability" }))
}

describe("UI / integration (React Testing Library + jsdom)", () => {
  it("TC-33 F4: impossible capacity shows the empty state; Clear filters brings rooms back", async () => {
    const { user } = setup()
    await user.type(screen.getByLabelText("Attendees"), "100")
    expect(screen.getByText("No rooms match your requirements")).toBeInTheDocument()
    expect(screen.queryByRole("region", { name: "Matching rooms" })).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Clear filters" }))
    expect(roomButtons()).toHaveLength(ROOMS.length)
  })

  it("TC-34 F1+F2: attendees and equipment narrow the list (exact capacity 40 kept)", async () => {
    const { user } = setup()
    await user.click(screen.getByLabelText("Computers"))
    await user.type(screen.getByLabelText("Attendees"), "40")
    const buttons = roomButtons()
    expect(buttons).toHaveLength(1)
    expect(buttons[0]).toHaveTextContent("IT Training Room 1")
    await user.type(screen.getByLabelText("Attendees"), "1") // 401 attendees
    expect(screen.getByText("No rooms match your requirements")).toBeInTheDocument()
  })

  it("TC-35 F5: switching rooms refreshes the result using the new room's bookings", async () => {
    const { user } = setup()
    await user.click(screen.getByRole("button", { name: /Engineering 101/ }))
    await check(user, "10:00", "11:00")
    expect(screen.getByRole("status")).toHaveTextContent("Available")
    await user.click(screen.getByRole("button", { name: /Science Lab 3/ }))
    expect(screen.getByRole("status")).toHaveTextContent("Unavailable")
    expect(screen.getByRole("status")).toHaveTextContent("Chemistry Practical")
    await user.click(screen.getByRole("button", { name: /Engineering 101/ }))
    expect(screen.getByRole("status")).toHaveTextContent("Available")
  })

  it("TC-36 F3: a blocked room is reported Unavailable with its reason", async () => {
    const { user } = setup()
    await user.click(screen.getByRole("button", { name: /Arts Studio 2/ }))
    await check(user, "10:00", "11:00")
    expect(screen.getByRole("status")).toHaveTextContent("Unavailable")
    expect(screen.getByRole("status")).toHaveTextContent("Maintenance")
  })

  it("TC-37 a filter that hides the selected room clears the selection and result", async () => {
    const { user } = setup()
    await user.click(screen.getByRole("button", { name: /Engineering 101/ }))
    await check(user, "10:00", "11:00")
    await user.click(screen.getByLabelText("Computers"))
    expect(screen.queryByRole("status")).not.toBeInTheDocument()
    expect(screen.getByText("Select a room")).toBeInTheDocument()
  })

  it("TC-58 Issue #2: a 121-minute request shows the improved message; catalog bookings are unchanged", async () => {
    const before = structuredClone(ROOMS)
    const { user } = setup()
    await user.click(screen.getByRole("button", { name: /Engineering 101/ }))
    await check(user, "17:00", "19:01")
    const status = screen.getByRole("status")
    expect(status).toHaveTextContent("Unavailable")
    expect(status).toHaveTextContent(
      "Booking is too long: 121 minutes requested, the maximum is 120 minutes. Choose an end time at or before 7:00 PM."
    )
    expect(ROOMS).toEqual(before)
  })

  it("TC-38 AC1/AC6: invalid time input shows a clear field error and no result", async () => {
    const { user } = setup()
    await user.click(screen.getByRole("button", { name: /Engineering 101/ }))
    await check(user, "9.30", "10:00")
    expect(screen.getByText("Invalid time format. Use HH:MM (e.g. 09:00).")).toBeInTheDocument()
    expect(screen.queryByRole("status")).not.toBeInTheDocument()
  })
})
