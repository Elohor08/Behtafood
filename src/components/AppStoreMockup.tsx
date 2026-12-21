import { AppIcon } from "./Logo";

/* Laid out on an 840px-wide Figma area; `c(px)` scales with the container. */
const c = (px: number) => `${(px / 8.4).toFixed(4)}cqw`;

function StatusIcons() {
  return (
    <svg viewBox="0 0 66 12" style={{ width: c(66) }} aria-hidden="true">
      <g fill="#000">
        <rect x="0" y="8" width="3" height="4" rx="1" />
        <rect x="5" y="6" width="3" height="6" rx="1" />
        <rect x="10" y="3" width="3" height="9" rx="1" />
        <rect x="15" y="0" width="3" height="12" rx="1" />
        <path d="M30 3.5a9 9 0 0 1 12 0l-1.4 1.5a7 7 0 0 0-9.2 0Zm2.6 3a5 5 0 0 1 6.8 0L36 10Z" />
        <rect x="46" y="1" width="18" height="10" rx="3" fill="none" stroke="#000" strokeOpacity=".4" />
        <rect x="48" y="3" width="14" height="6" rx="1.5" />
      </g>
    </svg>
  );
}

function Stat({ label, value, sub, stars }: { label: string; value: React.ReactNode; sub?: string; stars?: boolean }) {
  return (
    <div className="flex flex-1 flex-col items-center border-r border-black/10 last:border-0" style={{ gap: c(4) }}>
      <span className="font-medium uppercase text-black/40" style={{ fontSize: c(11), letterSpacing: "0.02em" }}>
        {label}
      </span>
      <span className="font-semibold text-black/80" style={{ fontSize: c(22), lineHeight: 1.1 }}>
        {value}
      </span>
      {stars ? (
        <span className="text-saffron" style={{ fontSize: c(13), letterSpacing: "0.05em" }}>
          ★★★★★
        </span>
      ) : (
        <span className="text-black/40" style={{ fontSize: c(13) }}>
          {sub}
        </span>
      )}
    </div>
  );
}

function StoreCard({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`absolute overflow-hidden bg-white text-black ${className ?? ""}`}
      style={{ width: c(375), height: c(470), borderTopLeftRadius: c(22), borderTopRightRadius: c(22), ...style }}
    >
      <div className="flex items-center justify-between font-semibold" style={{ padding: `${c(16)} ${c(18)} 0 ${c(33)}`, fontSize: c(15) }}>
        9:41
        <StatusIcons />
      </div>
      <p className="flex items-center text-[#007aff]" style={{ marginTop: c(18), paddingLeft: c(12), fontSize: c(17), gap: c(6) }}>
        <svg viewBox="0 0 10 18" style={{ width: c(10) }} fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
          <path d="M8.5 1 1.5 9l7 8" />
        </svg>
        Search
      </p>

      <div className="flex" style={{ margin: `${c(14)} ${c(20)} 0`, gap: c(16) }}>
        <AppIcon tile="bg-forest" mark="#ffb900" style={{ width: c(118), height: c(118), borderRadius: c(26) }} />
        <div className="flex flex-1 flex-col">
          <span className="font-semibold" style={{ fontSize: c(22) }}>Behtafood</span>
          <span className="text-black/50" style={{ fontSize: c(15) }}>Food ordering platform</span>
          <div className="mt-auto flex items-center justify-between" style={{ paddingBottom: c(4) }}>
            <span className="rounded-full bg-forest font-bold text-white" style={{ fontSize: c(15), padding: `${c(4)} ${c(22)}` }}>
              GET
            </span>
            <svg viewBox="0 0 20 24" style={{ width: c(19) }} fill="none" stroke="#007aff" strokeWidth={1.8} aria-hidden="true">
              <path d="M10 15V2m0 0L6 6m4-4 4 4M6 10H3v12h14V10h-3" />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex border-y border-black/10" style={{ margin: `${c(22)} 0 0 ${c(20)}`, padding: `${c(14)} 0` }}>
        <Stat label="2.3K Ratings" value="5.0" stars />
        <Stat label="Age" value="12+" sub="Years Old" />
        <Stat label="Category" value="⚇" sub="Family" />
        <Stat label="Developer" value="B" sub="Behtafood" />
      </div>

      <div style={{ padding: `${c(16)} ${c(20)} 0` }}>
        <div className="flex items-baseline justify-between">
          <span className="font-bold" style={{ fontSize: c(21) }}>What&apos;s New</span>
          <span className="text-[#007aff]" style={{ fontSize: c(17) }}>Version History</span>
        </div>
        <div className="flex justify-between text-black/50" style={{ fontSize: c(14), marginTop: c(10) }}>
          <span>Version 1.3.1</span>
          <span>1w ago</span>
        </div>
        <p style={{ fontSize: c(14), marginTop: c(10) }}>Bugfixes and improvements.</p>
      </div>
    </div>
  );
}

/** Three overlapping App Store listings, as in the "Download the app" slide. */
export function AppStoreMockup() {
  return (
    <div className="@container mx-auto w-full max-w-[840px]">
      <div className="relative overflow-hidden" style={{ height: c(432) }}>
        <StoreCard style={{ left: 0, top: c(70) }} />
        <StoreCard style={{ right: 0, top: c(70) }} />
        <StoreCard className="z-10" style={{ left: c(235), top: 0 }} />
      </div>
    </div>
  );
}
