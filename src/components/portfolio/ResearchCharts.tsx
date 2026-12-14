import { useEffect, useRef, useState } from "react";
import { Activity, BarChart3, ChartLine, Layers, Network } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { borrowing, companies, debtEquity, dupont, funding, indicators } from "@/content/research";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "./AnimatedNumber";

const views = [
  { key: "trends", title: "Debt-equity", icon: ChartLine },
  { key: "funding", title: "Funding", icon: BarChart3 },
  { key: "borrowing", title: "Borrowings", icon: Layers },
  { key: "coverage", title: "Coverage & spread", icon: Activity },
  { key: "dupont", title: "DuPont", icon: Network },
] as const;
type View = (typeof views)[number]["key"];
const colors = companies.map((_, index) => `var(--chart-${index + 1})`);
const axis = {
  tick: { fill: "var(--muted-foreground)", fontSize: 11 },
  axisLine: false,
  tickLine: false,
};
const tips = {
  contentStyle: {
    background: "var(--popover)",
    color: "var(--popover-foreground)",
    border: "1px solid var(--border)",
    borderRadius: 8,
  },
  labelStyle: { color: "var(--foreground)" },
  cursor: { fill: "var(--secondary)", opacity: 0.4 },
};
const viewTitles: Record<View, string> = {
  trends: "Five-year debt-equity trends",
  funding: "Cumulative sources of finance",
  borrowing: "FY2026 borrowing composition",
  coverage: "Five-year average coverage and leverage spread",
  dupont: "FY2026 DuPont analysis",
};
const units: Record<View, string> = {
  trends: "Debt / shareholders’ funds · times (x)",
  funding: "FY2022–FY2026 · ₹ crore",
  borrowing: "Share of total debt · %",
  coverage: "Interest coverage (x) and leverage spread (percentage points)",
  dupont: "Profitability, asset efficiency and financial leverage",
};

function DataTable({ view }: { view: View }) {
  let headers: string[];
  let rows: (string | number)[][];
  if (view === "trends") {
    headers = ["Year", ...companies];
    rows = debtEquity.map((row) => [
      row.year,
      ...companies.map((company) => row[company].toFixed(2)),
    ]);
  } else if (view === "funding") {
    headers = ["Company", "Internal (₹ cr)", "External (₹ cr)", "Internal share"];
    rows = funding.map((row) => [
      row.company,
      row.internal.toLocaleString("en-IN"),
      row.external.toLocaleString("en-IN"),
      `${row.share.toFixed(1)}%`,
    ]);
  } else if (view === "borrowing") {
    headers = ["Company", "Total debt (₹ cr)", "Secured LT %", "Unsecured LT %", "Short-term %"];
    rows = borrowing.map((row) => [
      row.company,
      row.debt.toLocaleString("en-IN"),
      row.secured.toFixed(1),
      row.unsecured.toFixed(1),
      row.shortTerm.toFixed(1),
    ]);
  } else if (view === "coverage") {
    headers = ["Company", "Coverage (x)", "Cost of debt %", "ROCE %", "Spread (pp)", "ROE %"];
    rows = indicators.map((row) => [
      row.company,
      row.coverage.toFixed(2),
      row.cost.toFixed(2),
      row.roce.toFixed(2),
      `+${row.spread.toFixed(2)}`,
      row.roe.toFixed(2),
    ]);
  } else {
    headers = ["Company", "Net margin %", "Turnover (x)", "Equity multiplier (x)", "ROE %"];
    rows = dupont.map((row) => [
      row.company,
      row.margin.toFixed(2),
      row.turnover.toFixed(2),
      row.multiplier.toFixed(2),
      row.roe.toFixed(2),
    ]);
  }
  return (
    <details className="mt-6 border-t border-border pt-4">
      <summary className="cursor-pointer text-sm font-bold text-primary">
        Source data · {viewTitles[view]}
      </summary>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-sm tabular-nums">
          <caption className="sr-only">
            {viewTitles[view]} — values from the group research paper
          </caption>
          <thead>
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="whitespace-nowrap border-b border-border p-3 font-bold text-foreground"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                {row.map((value, index) =>
                  index === 0 ? (
                    <th
                      key={index}
                      scope="row"
                      className="whitespace-nowrap border-b border-border p-3 font-semibold text-foreground"
                    >
                      {value}
                    </th>
                  ) : (
                    <td
                      key={index}
                      className="whitespace-nowrap border-b border-border p-3 text-body"
                    >
                      {value}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export function ResearchCharts() {
  const [view, setView] = useState<View>("trends");
  const [company, setCompany] = useState("MRF");
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!preference.matches);
    update();
    preference.addEventListener("change", update);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
    };
  }, []);
  const animation = { isAnimationActive: motion, animationDuration: 1500 };
  const selected = dupont.find((row) => row.company === company) ?? dupont[0];
  const bars = (
    data: typeof indicators,
    key: "coverage" | "spread",
    label: string,
    color: string,
  ) => (
    <div>
      <h5 className="mb-3 text-sm font-bold text-foreground">{label}</h5>
      <div className="h-64 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 12, right: 12, left: -22, bottom: 12 }}>
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="company"
              {...axis}
              interval={0}
              tickFormatter={(name: string) => (name === "Apollo Tyres" ? "Apollo" : name)}
            />
            <YAxis {...axis} />
            <Tooltip {...tips} />
            <Bar dataKey={key} name={label} fill={color} radius={[4, 4, 0, 0]} {...animation} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
  return (
    <div ref={ref} className="mt-8 border-t border-dashed border-border pt-7">
      <div role="tablist" aria-label="Research visualisations" className="flex flex-wrap gap-2">
        {views.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.key}
              id={`research-tab-${item.key}`}
              role="tab"
              aria-selected={view === item.key}
              aria-controls="research-chart-panel"
              variant={view === item.key ? "default" : "secondary"}
              onClick={() => setView(item.key)}
              className="h-auto whitespace-normal rounded-full px-4 py-2"
            >
              <Icon />
              {item.title}
            </Button>
          );
        })}
      </div>
      <div
        id="research-chart-panel"
        role="tabpanel"
        aria-labelledby={`research-tab-${view}`}
        className="mt-6 min-w-0"
      >
        <h4 className="text-xl font-extrabold text-foreground">{viewTitles[view]}</h4>
        <p className="mt-1 text-sm text-muted-foreground">{units[view]}</p>
        {view === "dupont" && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label htmlFor="dupont-company" className="text-sm font-bold text-foreground">
              Company
            </label>
            <select
              id="dupont-company"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground"
            >
              {companies.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        )}
        {view === "dupont" && selected && (
          <div key={company} className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Net profit margin", value: selected.margin, suffix: "%" },
              { label: "Asset turnover", value: selected.turnover, suffix: "x" },
              { label: "Equity multiplier", value: selected.multiplier, suffix: "x" },
              { label: "Reported ROE", value: selected.roe, suffix: "%" },
            ].map((factor) => (
              <div key={factor.label} className="border-l-2 border-primary bg-secondary p-4">
                <p className="text-xs font-semibold text-muted-foreground">{factor.label}</p>
                <p className="mt-2 text-2xl font-extrabold text-primary">
                  <AnimatedNumber value={factor.value} decimals={2} suffix={factor.suffix} />
                </p>
              </div>
            ))}
          </div>
        )}
        {visible ? (
          view === "coverage" ? (
            <div key={view} className="mt-5 grid min-w-0 gap-6 md:grid-cols-2">
              {bars(indicators, "coverage", "Interest coverage (x)", "var(--chart-1)")}
              {bars(indicators, "spread", "Leverage spread (pp)", "var(--chart-3)")}
            </div>
          ) : (
            <div key={view} className="mt-5 h-[340px] w-full min-w-0" aria-label={viewTitles[view]}>
              <ResponsiveContainer width="100%" height="100%">
                {view === "trends" ? (
                  <LineChart
                    data={debtEquity}
                    margin={{ top: 16, right: 16, left: -20, bottom: 10 }}
                  >
                    <CartesianGrid stroke="var(--border)" vertical={false} />
                    <XAxis
                      dataKey="year"
                      {...axis}
                      interval={0}
                      tickFormatter={(year: string) => year.replace("FY", "")}
                    />
                    <YAxis {...axis} domain={[0, 2]} />
                    <Tooltip
                      {...tips}
                      formatter={(value) =>
                        typeof value === "number" ? `${value.toFixed(2)}x` : value
                      }
                    />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                    {companies.map((name, index) => (
                      <Line
                        key={name}
                        type="linear"
                        dataKey={name}
                        stroke={colors[index]}
                        strokeWidth={3}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                        {...animation}
                      />
                    ))}
                  </LineChart>
                ) : view === "funding" ? (
                  <BarChart data={funding} margin={{ top: 16, right: 12, left: 0, bottom: 10 }}>
                    <CartesianGrid stroke="var(--border)" vertical={false} />
                    <XAxis
                      dataKey="company"
                      {...axis}
                      interval={0}
                      tickFormatter={(name: string) => (name === "Apollo Tyres" ? "Apollo" : name)}
                    />
                    <YAxis {...axis} tickFormatter={(value: number) => `${value / 1000}k`} />
                    <ReferenceLine y={0} stroke="var(--muted-foreground)" />
                    <Tooltip
                      {...tips}
                      formatter={(value) =>
                        typeof value === "number"
                          ? `₹${value.toLocaleString("en-IN")} crore`
                          : value
                      }
                    />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                    <Bar
                      dataKey="internal"
                      name="Internal sources"
                      fill="var(--chart-1)"
                      radius={[4, 4, 0, 0]}
                      {...animation}
                    />
                    <Bar
                      dataKey="external"
                      name="External sources (net)"
                      fill="var(--chart-2)"
                      radius={[4, 4, 0, 0]}
                      {...animation}
                    />
                  </BarChart>
                ) : view === "borrowing" ? (
                  <BarChart data={borrowing} margin={{ top: 16, right: 12, left: -20, bottom: 10 }}>
                    <CartesianGrid stroke="var(--border)" vertical={false} />
                    <XAxis
                      dataKey="company"
                      {...axis}
                      interval={0}
                      tickFormatter={(name: string) => (name === "Apollo Tyres" ? "Apollo" : name)}
                    />
                    <YAxis
                      {...axis}
                      domain={[0, 100]}
                      tickFormatter={(value: number) => `${value}%`}
                    />
                    <Tooltip
                      {...tips}
                      formatter={(value) =>
                        typeof value === "number" ? `${value.toFixed(1)}%` : value
                      }
                    />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                    <Bar
                      dataKey="secured"
                      name="Secured long-term"
                      fill="var(--chart-1)"
                      {...animation}
                    />
                    <Bar
                      dataKey="unsecured"
                      name="Unsecured long-term"
                      fill="var(--chart-2)"
                      {...animation}
                    />
                    <Bar
                      dataKey="shortTerm"
                      name="Short-term"
                      fill="var(--chart-3)"
                      {...animation}
                    />
                  </BarChart>
                ) : (
                  <BarChart data={dupont} margin={{ top: 16, right: 12, left: -20, bottom: 10 }}>
                    <CartesianGrid stroke="var(--border)" vertical={false} />
                    <XAxis
                      dataKey="company"
                      {...axis}
                      interval={0}
                      tickFormatter={(name: string) => (name === "Apollo Tyres" ? "Apollo" : name)}
                    />
                    <YAxis {...axis} tickFormatter={(value: number) => `${value}%`} />
                    <Tooltip
                      {...tips}
                      formatter={(value) =>
                        typeof value === "number" ? `${value.toFixed(2)}%` : value
                      }
                    />
                    <Bar
                      dataKey="roe"
                      name="Reported return on equity (%)"
                      fill="var(--chart-1)"
                      radius={[4, 4, 0, 0]}
                      {...animation}
                    />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          )
        ) : (
          <div className="mt-5 h-[340px]" />
        )}
        <p className="mt-3 text-sm leading-relaxed text-body">
          {view === "trends"
            ? "MRF’s debt-equity ratio moved from 0.20x to 0.11x, remaining the lowest in the sample."
            : view === "funding"
              ? "Apollo’s negative external sources represent net repayment; its internal funding share exceeds 100%."
              : view === "borrowing"
                ? "MRF’s reported short-term share is 84.1%. The three reported categories do not total 100%; no residual category has been inferred."
                : view === "coverage"
                  ? "MRF’s average interest coverage was 7.00x, versus 9.79x in FY2026. Coverage and spread are shown on separate scales."
                  : "DuPont links net profit margin × asset turnover × equity multiplier to return on equity. Reported ROE is preserved, not recomputed from rounded factors."}
        </p>
        <DataTable view={view} />
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Source: group research paper, detailed Tables 2–6. Figures are reproduced as reported;
          some chart summaries in the paper differ from its detailed tables.
        </p>
      </div>
    </div>
  );
}
