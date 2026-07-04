import { describe, it, expect } from "vitest";
import {
  materialLabel,
  materialDescription,
  printerTypeLabel,
  printerTypeDescription,
  materialsSummary,
  printerSummary,
  makeEffortLabel,
} from "../translate";

describe("materialLabel", () => {
  it("returns a friendly label for pla", () => {
    expect(materialLabel("pla")).toBe("Everyday plastic");
  });

  it("returns a friendly label for petg", () => {
    expect(materialLabel("petg")).toBe("Tougher plastic");
  });

  it("returns a friendly label for tpu", () => {
    expect(materialLabel("tpu")).toBe("Bendy rubber");
  });

  it("returns a friendly label for resin", () => {
    expect(materialLabel("resin")).toBe("Fine-detail resin");
  });
});

describe("materialDescription", () => {
  it("describes pla", () => {
    expect(materialDescription("pla")).toBe(
      "A great all-rounder. Strong enough for most things and easy to make."
    );
  });

  it("describes tpu", () => {
    expect(materialDescription("tpu")).toBe(
      "Soft and flexible, like a phone case or a grip."
    );
  });
});

describe("printerTypeLabel", () => {
  it("returns a friendly label for fdm", () => {
    expect(printerTypeLabel("fdm")).toBe("Standard 3D printer");
  });

  it("returns a friendly label for resin", () => {
    expect(printerTypeLabel("resin")).toBe("High-detail printer");
  });
});

describe("printerTypeDescription", () => {
  it("describes fdm", () => {
    expect(printerTypeDescription("fdm")).toBe("The common kind. Great for everyday objects.");
  });

  it("describes resin", () => {
    expect(printerTypeDescription("resin")).toBe("For crisp, finely detailed pieces.");
  });
});

describe("materialsSummary", () => {
  it("returns just the label for a single material", () => {
    expect(materialsSummary(["pla"])).toBe("Everyday plastic");
  });

  it("joins two materials with 'and'", () => {
    expect(materialsSummary(["pla", "petg"])).toBe("Everyday plastic and Tougher plastic");
  });

  it("joins three or more materials with commas and a trailing 'and'", () => {
    expect(materialsSummary(["pla", "petg", "tpu"])).toBe(
      "Everyday plastic, Tougher plastic and Bendy rubber"
    );
  });

  it("returns an empty string for an empty list", () => {
    expect(materialsSummary([])).toBe("");
  });
});

describe("printerSummary", () => {
  it("returns just the label for a single printer type", () => {
    expect(printerSummary(["fdm"])).toBe("Standard 3D printer");
  });

  it("joins two printer types with 'and'", () => {
    expect(printerSummary(["fdm", "resin"])).toBe("Standard 3D printer and High-detail printer");
  });
});

describe("makeEffortLabel", () => {
  it("labels times of 3 hours or less as quick", () => {
    expect(makeEffortLabel(0)).toBe("Quick to make");
    expect(makeEffortLabel(3)).toBe("Quick to make");
  });

  it("labels times between 4 and 8 hours as an afternoon project", () => {
    expect(makeEffortLabel(4)).toBe("An afternoon project");
    expect(makeEffortLabel(8)).toBe("An afternoon project");
  });

  it("labels times over 8 hours as a bigger build", () => {
    expect(makeEffortLabel(8.5)).toBe("A bigger build");
    expect(makeEffortLabel(24)).toBe("A bigger build");
  });
});
