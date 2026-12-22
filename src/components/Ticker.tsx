import { useEffect, useState } from "react";
import { Newspaper } from "lucide-react";

// Fixed, dated headlines. Nothing here is live: edit this list to change the strip.
const HEADLINES = [
  // bankofengland.co.uk, Monetary Policy Summary, December 2026
  { topic: "Rates", date: "Dec 2026", text: "Bank of England holds Bank Rate at 4% in a 5–4 vote" },
  // Barclays PLC 2024 results announcement
  { topic: "Banking", date: "FY 2024", text: "Barclays profit before tax rises 24% to £8.1bn" },
  // Bank of England PRA, PS1/26
  { topic: "Regulation", date: "Jan 2027", text: "Basel 3.1 capital rules take effect for UK banks" },
  // federalreserve.gov, FOMC statement, December 2026
  { topic: "Rates", date: "Dec 2026", text: "US Federal Reserve raises its target range to 4.00%–4.25%" },
  // Tesla Form 10-K, FY2025
  { topic: "Companies", date: "FY 2025", text: "Tesla revenue slips 3% to $94.8bn" },
  // fca.org.uk, About T+1 settlement
  { topic: "Markets", date: "Oct 2027", text: "UK set to move to next-day (T+1) settlement of share trades" },
  // gov.uk, HM Treasury, May 2025
  { topic: "Banking", date: "May 2025", text: "NatWest returns to full private ownership after 17 years" },
  // Bank of England PRA, PS24/25
  { topic: "Savings", date: "Dec 2025", text: "UK deposit protection limit rises from £85,000 to £120,000" },
];

type Headline = (typeof HEADLINES)[number];

function HeadlineItem({ item }: { item: Headline }) {
  return (
    <>
      <span className="text-[10px] font-mono font-bold uppercase px-1.5 rounded bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] shrink-0">
        {item.topic}
      </span>
      <span className="text-[12px] font-sans font-semibold text-[#F8FAFC] truncate">{item.text}</span>
      <span className="text-[10px] font-mono text-[#CBD5E1] shrink-0">{item.date}</span>
    </>
  );
}

function HeadlineList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex items-center shrink-0" aria-hidden={hidden || undefined}>
      {HEADLINES.map((item) => (
        <li
          key={item.text}
          className="flex items-center gap-2.5 px-6 h-[36px] border-r border-[#334155] shrink-0"
        >
          <HeadlineItem item={item} />
        </li>
      ))}
    </ul>
  );
}

export default function Ticker() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  // Used only when the visitor's device asks for reduced motion.
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setCurrent((n) => (n + 1) % HEADLINES.length), 6000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      aria-label="Finance brief"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="w-full bg-[#111827] border-y border-[#334155] overflow-hidden relative z-40 shadow-xl"
    >
      <div className="absolute left-0 top-0 bottom-0 bg-[#D4AF37] px-2.5 md:px-4 text-[10px] font-mono text-[#0B1426] flex items-center justify-center gap-2 font-extrabold tracking-widest uppercase z-50 shadow-lg border-r border-[#334155]">
        <Newspaper className="w-3.5 h-3.5" aria-hidden="true" />
        Finance Brief
      </div>

      <div className="h-[36px] pl-32 md:pl-36 overflow-hidden">
        {/* Scrolling strip. The list appears twice so the loop has no gap. It stops on hover. */}
        <div className="motion-reduce:hidden">
          <div className="flex animate-marquee whitespace-nowrap items-center hover:[animation-play-state:paused]!">
            <HeadlineList />
            <HeadlineList hidden />
          </div>
        </div>

        {/* Reduced motion: one headline at a time, with no movement. */}
        <div className="hidden motion-reduce:flex items-center gap-2.5 px-4 h-full whitespace-nowrap">
          <span className="sm:hidden text-[11px] leading-[14px] font-sans font-semibold text-[#F8FAFC] whitespace-normal line-clamp-2">
            {HEADLINES[current].text}
          </span>
          <div className="hidden sm:flex items-center gap-2.5 min-w-0">
            <HeadlineItem item={HEADLINES[current]} />
          </div>
        </div>
      </div>
    </section>
  );
}