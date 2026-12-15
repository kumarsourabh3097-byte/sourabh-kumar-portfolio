import { describe, expect, it } from "vitest";
import {
  awards,
  career,
  education,
  experience,
  eyCerts,
  iimMedals,
  profile,
  skills,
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
    expect(profile.headline).toBe("MBA Candidate | Operations & Supply Chain Management");
    expect(career.contributions).toContain("Supply Chain Coordination");
    expect(career).not.toHaveProperty("organisations");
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

  it("points every LinkedIn link at the one exact profile address", () => {
    expect(profile.linkedin).toBe("https://www.linkedin.com/in/sourabh-kumar-58a473418");
  });

  it("keeps academic journey entries free of percentage results", () => {
    expect(education.every((item) => !("result" in item))).toBe(true);
  });

  it("groups practical, marketing, digital and professional skills without proficiency scores", () => {
    expect(skills.map((group) => group.key)).toEqual([
      "operations",
      "marketing",
      "analytics",
      "power",
    ]);
    expect(skills[0]?.items).toEqual([
      "Order Processing",
      "Logistics Coordination",
      "Financial Operations",
      "Process Coordination",
      "Record Management",
    ]);
    expect(skills[1]?.items).toEqual([
      "Digital Marketing",
      "Customer Engagement",
      "Consumer Behaviour",
      "Sales and Product Promotion",
    ]);
    expect(skills[2]?.items).toContain("Microsoft PowerPoint");
  });
});
