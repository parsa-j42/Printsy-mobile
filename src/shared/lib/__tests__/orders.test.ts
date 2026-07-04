import { describe, expect, it } from "vitest";

import { buildTimeline, isActiveOrder, statusDescription, statusLabel, statusVariant } from "../orders";
import type { OrderStatus } from "../../types/order";

describe("statusLabel", () => {
  it("returns the plain-English label for requested", () => {
    expect(statusLabel("requested")).toBe("Request sent");
  });

  it("returns the plain-English label for in_escrow", () => {
    expect(statusLabel("in_escrow")).toBe("Payment held safely");
  });

  it("returns the plain-English label for completed", () => {
    expect(statusLabel("completed")).toBe("All done");
  });

  it("returns the plain-English label for cancelled", () => {
    expect(statusLabel("cancelled")).toBe("Cancelled");
  });
});

describe("statusDescription", () => {
  it("returns the description for requested", () => {
    expect(statusDescription("requested")).toBe("Waiting for the maker to reply.");
  });

  it("returns the description for rejected", () => {
    expect(statusDescription("rejected")).toBe("This maker could not take it on. Try another nearby.");
  });

  it("returns the description for completed", () => {
    expect(statusDescription("completed")).toBe("Picked up and paid out. Hope you love it.");
  });
});

describe("statusVariant", () => {
  it("maps requested to warning", () => {
    expect(statusVariant("requested")).toBe("warning");
  });

  it("maps accepted to success", () => {
    expect(statusVariant("accepted")).toBe("success");
  });

  it("maps rejected to destructive", () => {
    expect(statusVariant("rejected")).toBe("destructive");
  });

  it("maps in_escrow to accent", () => {
    expect(statusVariant("in_escrow")).toBe("accent");
  });

  it("maps printing to primary", () => {
    expect(statusVariant("printing")).toBe("primary");
  });

  it("maps ready_for_handoff to primary", () => {
    expect(statusVariant("ready_for_handoff")).toBe("primary");
  });

  it("maps completed to success", () => {
    expect(statusVariant("completed")).toBe("success");
  });

  it("maps cancelled to default", () => {
    expect(statusVariant("cancelled")).toBe("default");
  });
});

describe("isActiveOrder", () => {
  const activeStatuses: OrderStatus[] = [
    "requested",
    "accepted",
    "in_escrow",
    "printing",
    "ready_for_handoff",
  ];

  const inactiveStatuses: OrderStatus[] = ["completed", "rejected", "cancelled"];

  it.each(activeStatuses)("treats %s as active", (status) => {
    expect(isActiveOrder(status)).toBe(true);
  });

  it.each(inactiveStatuses)("treats %s as not active", (status) => {
    expect(isActiveOrder(status)).toBe(false);
  });
});

describe("buildTimeline", () => {
  const createdAt = "2026-01-01T00:00:00.000Z";

  it("builds a happy-path timeline for printing with four timestamps and two pending steps", () => {
    const timeline = buildTimeline(createdAt, "printing");

    expect(timeline).toHaveLength(6);
    expect(timeline.map((event) => event.status)).toEqual([
      "requested",
      "accepted",
      "in_escrow",
      "printing",
      "ready_for_handoff",
      "completed",
    ]);

    const withTimestamp = timeline.filter((event) => event.at !== null);
    const withoutTimestamp = timeline.filter((event) => event.at === null);

    expect(withTimestamp).toHaveLength(4);
    expect(withoutTimestamp).toHaveLength(2);
    expect(withoutTimestamp.map((event) => event.status)).toEqual(["ready_for_handoff", "completed"]);

    // Timestamps should be in increasing order and all at/after the created time.
    const times = withTimestamp.map((event) => new Date(event.at as string).getTime());
    for (let i = 1; i < times.length; i += 1) {
      expect(times[i]).toBeGreaterThan(times[i - 1]);
    }
    expect(times[0]).toBe(new Date(createdAt).getTime());
  });

  it("builds a two-event timeline for rejected orders", () => {
    const timeline = buildTimeline(createdAt, "rejected");

    expect(timeline).toHaveLength(2);
    expect(timeline[0]).toMatchObject({ status: "requested", label: "Request sent" });
    expect(timeline[0].at).not.toBeNull();
    expect(timeline[1]).toMatchObject({ status: "rejected", label: "Not available" });
    expect(timeline[1].at).not.toBeNull();
  });

  it("builds a two-event timeline for cancelled orders", () => {
    const timeline = buildTimeline(createdAt, "cancelled");

    expect(timeline).toHaveLength(2);
    expect(timeline[0].status).toBe("requested");
    expect(timeline[1].status).toBe("cancelled");
  });

  it("marks every step as reached once an order is completed", () => {
    const timeline = buildTimeline(createdAt, "completed");

    expect(timeline).toHaveLength(6);
    expect(timeline.every((event) => event.at !== null)).toBe(true);
  });
});
