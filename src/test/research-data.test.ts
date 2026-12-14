import { describe, expect, it } from "vitest";
import {
  borrowing,
  companies,
  debtEquity,
  dupont,
  funding,
  indicators,
  research,
} from "@/content/research";

describe("Supplied portfolio project figures", () => {
  it("preserves approximately ₹12,000 RUHZAN revenue without additional sales metrics", () => {
    expect(research.revenue).toBe(12000);
    expect(research).not.toHaveProperty("conversionRate");
  });

  it("credits all four group co-authors without inventing a publication address", () => {
    expect(research.authors).toEqual([
      "Soham Mahata",
      "Puspendu Ghosh",
      "Sourabh Kumar",
      "Shivansh Dwivedi",
    ]);
    expect(research.submitted).toBe("22 September 2026");
    expect(research.publicationUrl).toBeNull();
  });

  it("preserves every Table 2 debt-equity value instead of the differing rounded figure", () => {
    expect(debtEquity.map((row) => companies.map((company) => row[company]))).toEqual([
      [0.2, 0.53, 0.64, 1.8],
      [0.16, 0.44, 0.61, 1.41],
      [0.12, 0.28, 0.4, 1.0],
      [0.16, 0.23, 0.44, 0.96],
      [0.11, 0.16, 0.6, 0.78],
    ]);
    expect(debtEquity.map((row) => row.year)).toEqual([
      "FY2022",
      "FY2023",
      "FY2024",
      "FY2025",
      "FY2026",
    ]);
  });

  it("preserves all funding amounts including Apollo's negative external source", () => {
    expect(funding.map((row) => [row.internal, row.external, row.share])).toEqual([
      [14692, 509, 96.7],
      [11666, -1429, 114.0],
      [4299, 2892, 59.8],
      [4299, 2153, 66.6],
    ]);
  });

  it("preserves reported borrowing shares without normalising to 100%", () => {
    expect(borrowing.map((row) => [row.debt, row.secured, row.unsecured, row.shortTerm])).toEqual([
      [2366, 3.2, 4.2, 84.1],
      [2632, 57.1, 0.0, 30.3],
      [3011, 41.6, 8.3, 34.4],
      [4746, 52.8, 0.5, 38.1],
    ]);
  });

  it("preserves all five-year financial indicators without recalculating spreads", () => {
    expect(
      indicators.map((row) => [row.coverage, row.cost, row.roce, row.spread, row.roe]),
    ).toEqual([
      [7.0, 13.69, 12.34, 2.17, 8.82],
      [4.72, 10.92, 11.43, 2.79, 8.39],
      [3.01, 13.59, 13.84, 3.91, 9.63],
      [2.78, 9.34, 14.79, 8.38, 11.12],
    ]);
  });

  it("preserves all DuPont factors and reported ROE rather than multiplying rounded inputs", () => {
    expect(dupont.map((row) => [row.margin, row.turnover, row.multiplier, row.roe])).toEqual([
      [7.79, 0.97, 1.52, 11.57],
      [4.82, 0.98, 1.74, 8.21],
      [4.45, 1.13, 2.76, 13.83],
      [4.75, 1.03, 2.63, 12.81],
    ]);
  });

  it("preserves MRF summary indicators and distinguishes average from FY2026 coverage", () => {
    expect(research.highlights).toEqual({
      internalFunding: 96.7,
      totalDebt: 2366,
      shortTerm: 84.1,
      averageCoverage: 7.0,
      coverage2026: 9.79,
      roe2026: 11.57,
    });
  });
});
