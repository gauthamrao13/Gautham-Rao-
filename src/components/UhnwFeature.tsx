import { ArrowRight, FileText, Sparkles } from "lucide-react";

interface UhnwFeatureProps {
  isDarkMode: boolean;
}

const CASE_STUDY_URL = "/projects/uhnw/index.html";
const REPORT_URL = "/projects/uhnw/files/UHNW_Investment_Report.pdf";

// Growth of £100, every third month from Nov 2016 to Nov 2026 (from the Excel model)
const PORTFOLIO = [100, 105.7, 106.5, 108.7, 108.1, 107.8, 110.8, 114.1, 110.7, 111.6, 115.9, 123, 123.6, 120, 120.1, 123.1, 127.3, 128.5, 136.2, 143.7, 146.6, 141.2, 139.4, 138.5, 136.7, 137.4, 135.2, 139.3, 142.2, 150.5, 154.2, 159.5, 168.8, 169.5, 165.6, 173.5, 180.9, 185.7, 188.6, 191.8, 189.5];
const BENCHMARK = [100, 105.8, 106.4, 109.1, 108.7, 108.8, 111.4, 114.7, 111.2, 112.2, 116.5, 124.3, 124.3, 121.1, 123.9, 127.8, 132.2, 131.8, 138, 145.6, 148.3, 140.6, 137.4, 136.6, 134.1, 133.4, 132.2, 135.8, 137.7, 146.3, 148.5, 154, 161.4, 161.3, 158.1, 165.7, 175.8, 182.4, 187.3, 189.3, 186.5];

const toPoints = (values: number[]) =>
  values.map((v, i) => `${(i * 15).toFixed(0)},${(250 - (v - 90) * 2.2).toFixed(1)}`).join(" ");

const STATS = [
  { value: "6.6%", label: "Return a year", note: "Benchmark 6.4%" },
  { value: "0.58", label: "Sharpe ratio", note: "Benchmark 0.55" },
  { value: "−11.4%", label: "Worst fall", note: "Client limit −20%" },
  { value: "9,560", label: "Excel formulas", note: "16 of 16 checks pass" }
];

const SKILLS = ["Asset Allocation", "Performance & Risk", "Stress Testing", "Rebalancing", "Excel Dashboard", "Committee Reporting"];

export default function UhnwFeature({ isDarkMode }: UhnwFeatureProps) {
  const muted = isDarkMode ? "text-slate-400" : "text-slate-600";
  const strong = isDarkMode ? "text-white" : "text-slate-900";
  const gold = isDarkMode ? "text-[#D4AF37]" : "text-amber-700";
  const rule = isDarkMode ? "border-[#334155]" : "border-slate-200";

  return (
    <article
      className={`mb-12 sm:mb-16 rounded-2xl border overflow-hidden ${
        isDarkMode
          ? "bg-[#1E293B] border-[#D4AF37]/30 shadow-xl"
          : "bg-white border-amber-500/30 shadow-sm"
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Story */}
        <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-6">
          <span className={`self-start bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-xs font-mono px-2.5 py-1 rounded font-bold flex items-center ${gold}`}>
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            New case study
          </span>
          <h3 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${strong}`}>
            Managing £50m for a family office
          </h3>
          <p className={`text-sm sm:text-base leading-relaxed ${muted}`}>
            A seven-asset portfolio for a fictional ultra-wealthy UK family, tested on ten years of real market data. It covers performance, risk, stress tests and the trades I would recommend, delivered as an Excel model, an 8-page report and a 10-slide committee deck.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className={`text-xs font-mono px-2 py-0.5 rounded-md border bg-[#D4AF37]/5 border-[#D4AF37]/20 ${gold}`}
              >
                {skill}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={CASE_STUDY_URL}
              className="inline-flex items-center justify-center bg-[#D4AF37] hover:bg-amber-600 text-[#0B1426] font-mono text-xs uppercase font-extrabold py-3.5 px-6 rounded-lg transition-all"
            >
              Explore the case study
              <ArrowRight className="w-4 h-4 ml-2 shrink-0" />
            </a>
            <a
              href={REPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center font-mono text-xs uppercase font-bold py-3.5 px-6 rounded-lg border transition-all hover:border-[#D4AF37] ${rule} ${strong}`}
            >
              <FileText className="w-4 h-4 mr-2 shrink-0" />
              Read the report
            </a>
          </div>
        </div>

        {/* Chart */}
        <a
          href={CASE_STUDY_URL}
          aria-label="Open the £50m portfolio case study"
          className={`p-6 sm:p-8 lg:p-10 flex flex-col justify-center border-t lg:border-t-0 lg:border-l ${rule} ${
            isDarkMode ? "bg-[#0B1426]" : "bg-slate-50"
          }`}
        >
          <span className={`text-sm font-bold ${strong}`}>£100 grew to £190 in ten years</span>
          <span className={`text-xs mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 ${muted}`}>
            <span className="flex items-center"><span className="w-4 h-[3px] rounded-full bg-[#D4AF37] mr-1.5" />Portfolio</span>
            <span className="flex items-center"><span className="w-4 h-[3px] rounded-full bg-[#5B8DEF] mr-1.5" />Benchmark, £187</span>
          </span>
          <svg viewBox="0 0 606 260" className="w-full mt-4" role="img" aria-label="Line chart of portfolio growth against its benchmark, 2016 to 2026">
            <defs>
              <linearGradient id="uhnw-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#D4AF37" stopOpacity="0.28" />
                <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points={`0,250 ${toPoints(PORTFOLIO)} 600,250`} fill="url(#uhnw-fill)" />
            <line x1="0" y1="250" x2="600" y2="250" stroke="#64748B" strokeOpacity="0.5" />
            <polyline points={toPoints(BENCHMARK)} fill="none" stroke="#5B8DEF" strokeWidth="2.5" strokeLinejoin="round" />
            <polyline points={toPoints(PORTFOLIO)} fill="none" stroke="#D4AF37" strokeWidth="3.5" strokeLinejoin="round" />
            <circle cx="600" cy={250 - (189.5 - 90) * 2.2} r="5" fill="#D4AF37" />
          </svg>
          <span className={`flex justify-between text-xs mt-1 ${muted}`}>
            <span>Nov 2016</span>
            <span>Nov 2026</span>
          </span>
        </a>
      </div>

      {/* Headline figures */}
      <div className={`grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-8 border-t ${rule}`}>
        {STATS.map((stat) => (
          <div key={stat.label}>
            <span className={`block text-2xl sm:text-3xl font-extrabold tracking-tight ${gold}`}>{stat.value}</span>
            <span className={`block text-sm font-bold mt-1 ${strong}`}>{stat.label}</span>
            <span className={`block text-xs mt-0.5 ${muted}`}>{stat.note}</span>
          </div>
        ))}
      </div>
      <p className={`px-6 sm:px-8 pb-6 text-xs ${muted}`}>
        Fictional client and hypothetical back-test. Not investment advice.
      </p>
    </article>
  );
}
