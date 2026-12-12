import { describe, expect, it } from "vitest";
import {
  awards,
  career,
  education,
  experience,
  eyCerts,
  iimMedals,
  profile,
} from "@/content/portfolio";

describe("Sourabh Kumar portfolio content", () => {
  it("keeps the MBA and professional experience dates exact", () => {
    expect(education[0]?.period).toBe("2026 – Ongoing");
    expect(experience.period).toBe("December 2020 – January 2024");
  });

  it("preserves every operational volume from the CV", () => {
    expect(experience.highlights.map((item) => item.value)).toEqual([
      "15–25",
      "100+",
      "15–30",
      "5–15",
    ]);
  });

  it("keeps operations and supply chain as the primary career direction", () => {
    expect(profile.primaryDirection).toBe("Operations & Supply Chain Management");
    expect(profile.headline).toBe("MBA Candidate | Operations & Supply Chain Management");
    expect(career.primaryRoles).toContain("Supply Chain Analyst");
    expect(career.secondaryRoles).toEqual(["Marketing Executive", "Brand Management"]);
  });

  it("keeps marketing and consumer behaviour secondary to the operations direction", () => {
    expect(profile.secondary).toBe("Marketing & Consumer Behaviour");
    expect(profile.tags.slice(0, 2)).toEqual(["Operations", "Supply Chain"]);
    expect(career.primaryRoles).not.toContain("Marketing Executive");
    expect(career.primaryRoles).not.toContain("Brand Management");
  });

  it("lists all three awards and all five IIM medals", () => {
    expect(awards.map((award) => `${award.place}-${award.year}`)).toEqual([
      "1st-2019",
      "3rd-2017",
      "2nd-2015",
    ]);
    expect(iimMedals).toHaveLength(5);
  });

  it("lists all twelve Ernst & Young certificates without additions", () => {
    expect(eyCerts.flatMap((group) => group.items)).toHaveLength(12);
  });
});
