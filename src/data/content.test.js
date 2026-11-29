import { describe, expect, it } from "vitest";
import { projects } from "./projects";
import { certificates } from "./certificates";
import { skillGroups } from "./skills";

describe("Portfolio content invariants", () => {
  it("contains exactly four verified projects", () => {
    expect(projects.map((p) => p.name)).toEqual([
      "AirMesh",
      "PixelShrink",
      "GitHub Analyzer",
      "NexSight",
    ]);
  });

  it("AirMesh description mentions alerts and notifications", () => {
    const airmesh = projects.find((p) => p.slug === "airmesh");
    expect(airmesh?.description.toLowerCase()).toContain("alerts");
    expect(airmesh?.description.toLowerCase()).toContain("notifications");
  });

  it("contains exactly five certificates (including Embed Thon)", () => {
    expect(certificates).toHaveLength(5);
    const ids = certificates.map((c) => c.id);
    expect(ids).toContain("embedthon");
  });

  it("contains five technical skill groups without fake ratings", () => {
    expect(skillGroups).toHaveLength(5);
    skillGroups.forEach((group) => {
      expect(group).not.toHaveProperty("rating");
      expect(group).not.toHaveProperty("level");
    });
  });
});
