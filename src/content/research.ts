// Transcribed from the detailed Tables 2–6 of the supplied group research paper.
// The paper's rounded figure summaries differ; never substitute or recompute them.
export const research = {
  title:
    "Sources of Finance and Capital Structure Strategy of MRF Limited: A Five-Year Comparative Study with Apollo Tyres, CEAT and JK Tyre.",
  authors: ["Soham Mahata", "Puspendu Ghosh", "Sourabh Kumar", "Shivansh Dwivedi"],
  submitted: "22 September 2026",
  period: "FY2022–FY2026",
  // Replace with the final publication/document URL when supplied; null uses the uploaded paper.
  publicationUrl: null as string | null,
  revenue: 12000,
  highlights: {
    internalFunding: 96.7,
    totalDebt: 2366,
    shortTerm: 84.1,
    averageCoverage: 7.0,
    coverage2026: 9.79,
    roe2026: 11.57,
  },
};

export const companies = ["MRF", "Apollo Tyres", "CEAT", "JK Tyre"] as const;
export type Company = (typeof companies)[number];

export const debtEquity = [
  { year: "FY2022", MRF: 0.2, "Apollo Tyres": 0.53, CEAT: 0.64, "JK Tyre": 1.8 },
  { year: "FY2023", MRF: 0.16, "Apollo Tyres": 0.44, CEAT: 0.61, "JK Tyre": 1.41 },
  { year: "FY2024", MRF: 0.12, "Apollo Tyres": 0.28, CEAT: 0.4, "JK Tyre": 1.0 },
  { year: "FY2025", MRF: 0.16, "Apollo Tyres": 0.23, CEAT: 0.44, "JK Tyre": 0.96 },
  { year: "FY2026", MRF: 0.11, "Apollo Tyres": 0.16, CEAT: 0.6, "JK Tyre": 0.78 },
];

export const funding = [
  { company: "MRF", internal: 14692, external: 509, share: 96.7 },
  { company: "Apollo Tyres", internal: 11666, external: -1429, share: 114.0 },
  { company: "CEAT", internal: 4299, external: 2892, share: 59.8 },
  { company: "JK Tyre", internal: 4299, external: 2153, share: 66.6 },
];

export const borrowing = [
  { company: "MRF", debt: 2366, secured: 3.2, unsecured: 4.2, shortTerm: 84.1 },
  { company: "Apollo Tyres", debt: 2632, secured: 57.1, unsecured: 0.0, shortTerm: 30.3 },
  { company: "CEAT", debt: 3011, secured: 41.6, unsecured: 8.3, shortTerm: 34.4 },
  { company: "JK Tyre", debt: 4746, secured: 52.8, unsecured: 0.5, shortTerm: 38.1 },
];

export const indicators = [
  { company: "MRF", coverage: 7.0, cost: 13.69, roce: 12.34, spread: 2.17, roe: 8.82 },
  { company: "Apollo Tyres", coverage: 4.72, cost: 10.92, roce: 11.43, spread: 2.79, roe: 8.39 },
  { company: "CEAT", coverage: 3.01, cost: 13.59, roce: 13.84, spread: 3.91, roe: 9.63 },
  { company: "JK Tyre", coverage: 2.78, cost: 9.34, roce: 14.79, spread: 8.38, roe: 11.12 },
];

export const dupont = [
  { company: "MRF", margin: 7.79, turnover: 0.97, multiplier: 1.52, roe: 11.57 },
  { company: "Apollo Tyres", margin: 4.82, turnover: 0.98, multiplier: 1.74, roe: 8.21 },
  { company: "CEAT", margin: 4.45, turnover: 1.13, multiplier: 2.76, roe: 13.83 },
  { company: "JK Tyre", margin: 4.75, turnover: 1.03, multiplier: 2.63, roe: 12.81 },
];
