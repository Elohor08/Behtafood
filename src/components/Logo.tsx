/** The Behtafood bowl mark, traced from the brand logo. Colours: red, saffron, white, black, forest. */
export const LOGO_PATH =
  "M0 0H44A44.5 21 0 0 0 133 0H177C174 21 158 39 144 46.5L156.5 49.5C153 65 122 81 88.5 81C55 81 24 65 20.5 49.5L33 46.5C19 39 3 21 0 0Z";

export function LogoMark({ className = "h-[15px] w-8", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 177 81" className={className} aria-hidden="true">
      <path fill={color} d={LOGO_PATH} />
    </svg>
  );
}

/** Square app icon: a mark on a coloured tile. */
export function AppIcon({
  className,
  tile = "bg-sun",
  mark = "#014425",
  style,
}: {
  className?: string;
  tile?: string;
  mark?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span className={`grid shrink-0 place-items-center ${tile} ${className ?? ""}`} style={style}>
      <LogoMark className="h-[34%] w-[66%]" color={mark} />
    </span>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-1.5 text-xl font-bold tracking-tight text-white ${className}`}>
      <LogoMark className="h-[14px] w-[30px]" color="#ffb900" />
      Behtafood
    </span>
  );
}
