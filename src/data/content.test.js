import { describe, expect, it } from "vitest";
import { projects } from "./projects";
import { skillsData, SKILL_CATEGORIES } from "./skills";
import { educationTimeline, achievementEntry } from "./education";

describe("Portfolio content invariants", () => {
  it("contains only verified projects and excludes GitHub Analyzer", () => {
    const names = projects.map((p) => p.name);
    expect(names).toEqual(["AirMesh", "PixelShrink", "NexSight"]);
    expect(names).not.toContain("GitHub Analyzer");
  });

  it("AirMesh description mentions pollution alerts", () => {
    const airmesh = projects.find((p) => p.slug === "airmesh");
    expect(airmesh?.description.toLowerCase()).toContain("alerts");
  });

  it("skills data uses the four required filter categories without fake ratings", () => {
    expect(SKILL_CATEGORIES).toEqual([
      "ALL",
      "LANGUAGES",
      "AI / ML",
      "WEB DEVELOPMENT",
      "TOOLS & PLATFORMS",
    ]);
    skillsData.forEach((skill) => {
      expect(skill).not.toHaveProperty("rating");
      expect(skill).not.toHaveProperty("level");
    });
  });

  it("education timeline includes P.A. College of Engineering (2025–2029) and GHSS Paravanadukam (2024–2025)", () => {
    expect(educationTimeline[0].institution).toBe("P.A. College of Engineering");
    expect(educationTimeline[0].period).toBe("2025–2029");
    expect(educationTimeline[1].institution).toBe("GHSS Paravanadukam");
    expect(educationTimeline[1].period).toBe("2024–2025");
    expect(achievementEntry.title).toContain("Embed Thon");
  });
});
