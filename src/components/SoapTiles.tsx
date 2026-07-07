import { useEffect, useState } from "react";

interface TileData {
  label: string;
  baseXOffset: number;
  delay: number;
}

const TILES: TileData[] = [
  { label: "Private Discord & Networking", baseXOffset: 120, delay: 0 },
  { label: "Weekly Market Alpha Drops", baseXOffset: 180, delay: 100 },
  { label: "Exclusive Web3 Tooling Access", baseXOffset: 240, delay: 200 },
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export default function SoapTiles({ scrollProgress }: { scrollProgress: number }) {
  const [isDesktop, setIsDesktop] = useState(true);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const visible = scrollProgress > 0.75;

  return (
    <div
      className={
        "absolute left-4 right-4 md:left-[64px] top-[38%] md:top-1/2 -translate-y-1/2 flex flex-col gap-2 md:gap-[10px] z-40 pointer-events-auto transition-all duration-[800ms] ease-out " +
        (visible
          ? "opacity-100 translate-x-0"
          : "opacity-0 -translate-x-6 md:-translate-x-12 pointer-events-none")
      }
    >
      {TILES.map((tile, i) => {
        const offsetProgress = clamp01(
          (scrollProgress - 0.75 - tile.delay / 1000) / 0.22
        );
        const responsiveOffset = isDesktop
          ? tile.baseXOffset
          : tile.baseXOffset * 0.25;
        const translateX = (offsetProgress - 1) * responsiveOffset;
        const opacity = offsetProgress;
        const blur = (1 - offsetProgress) * 12;

        const baseHeight = isDesktop ? 138 : 52;
        const shift = baseHeight * 0.1;
        let hoverY = 0;
        let scale = 1;
        if (isDesktop && hovered !== null) {
          if (i === hovered) scale = 1.2;
          else if (i < hovered) hoverY = -shift;
          else hoverY = shift;
        }

        return (
          <div
            key={tile.label}
            onMouseEnter={() => isDesktop && setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className="w-full md:w-auto md:self-start cursor-pointer"
            style={{
              transform: `translateX(${translateX}px)`,
              opacity,
              filter: blur > 0.01 ? `blur(${blur}px)` : "none",
              willChange: "transform, opacity, filter",
            }}
          >
            <div
              className="group relative h-[52px] sm:h-[72px] md:h-[138px] text-black bg-white rounded-xl sm:rounded-2xl md:rounded-[34px] flex items-center justify-center px-4 sm:px-8 md:px-14 w-full whitespace-nowrap origin-left transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `translateY(${hoverY}px) scale(${scale})` }}
            >
              <span
                className="font-michroma font-medium text-[11px] sm:text-[14px] md:text-[23px] leading-[16px] sm:leading-[22px] md:leading-[34px] tracking-tight"
                style={{ letterSpacing: "-0.03em" }}
              >
                {tile.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
