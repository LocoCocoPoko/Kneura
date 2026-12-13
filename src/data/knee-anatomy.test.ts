import { describe, expect, it } from "vitest";
import {
  CAMERA_PRESETS,
  INJURY_SLUG_TO_STRUCTURE,
  KNEE_STRUCTURES,
  PAIN_PINPOINT_DISCLAIMER,
  getKneeStructureById,
  getStructureForInjurySlug,
} from "./knee-anatomy";

describe("knee-anatomy explorer data", () => {
  it("defines all nine core anatomical knee structures with role and pain guidance", () => {
    const ids = KNEE_STRUCTURES.map((s) => s.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        "femur",
        "tibia",
        "fibula",
        "patella",
        "patellar-tendon",
        "acl",
        "pcl",
        "collaterals",
        "meniscus",
      ])
    );

    for (const structure of KNEE_STRUCTURES) {
      expect(structure.name.length).toBeGreaterThan(3);
      expect(structure.role.length).toBeGreaterThan(20);
      expect(structure.typicalPainFeel.length).toBeGreaterThan(20);
      expect(structure.symptomCues.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("maps each injury detail route slug to its matching anatomical structure", () => {
    expect(getStructureForInjurySlug("patellar-dislocation")).toBe("patella");
    expect(getStructureForInjurySlug("acl-injuries")).toBe("acl");
    expect(getStructureForInjurySlug("meniscus-tears")).toBe("meniscus");
    expect(INJURY_SLUG_TO_STRUCTURE["acl-injuries"]).toBe("acl");
    expect(getStructureForInjurySlug(undefined)).toBe("patella");
  });

  it("provides all four camera view presets and a clear non-diagnostic disclaimer", () => {
    expect(Object.keys(CAMERA_PRESETS)).toEqual(["front", "side", "back", "reset"]);
    expect(PAIN_PINPOINT_DISCLAIMER.toLowerCase()).toContain("not a self-diagnosis");
    expect(getKneeStructureById("meniscus").name).toContain("Meniscus");
  });
});
