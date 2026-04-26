import { describe, expect, it } from "vitest"
import { can } from "../examples/permission-check/permissionCheck"

describe("can", () => {
  it("allows owners to manage billing and infrastructure", () => {
    expect(can("owner", "billing:write")).toBe(true)
    expect(can("owner", "servers:write")).toBe(true)
  })

  it("allows support to work with tickets but not servers", () => {
    expect(can("support", "tickets:write")).toBe(true)
    expect(can("support", "servers:write")).toBe(false)
  })

  it("keeps viewer role read-only", () => {
    expect(can("viewer", "users:read")).toBe(true)
    expect(can("viewer", "users:write")).toBe(false)
  })
})
