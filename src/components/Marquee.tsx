import type { ReactNode } from "react";

interface MarqueeProps {
  gap?: string;
  speed?: number;
  fade?: boolean;
  children: ReactNode;
}

export default function Marquee({ gap = "40px", speed = 20, fade = true, children }: MarqueeProps) {
  const groupStyle: React.CSSProperties = {
    display: "flex",
    gap,
    paddingRight: gap,
    flex: "0 0 auto",
    width: "max-content",
    alignItems: "center",
  };

  const fadeMask =
    "linear-gradient(to right, transparent, white 15%, white 85%, transparent)";

  return (
    <div
      className="marquee-container"
      style={
        fade
          ? {
              maskImage: fadeMask,
              WebkitMaskImage: fadeMask,
            }
          : undefined
      }
    >
      <div
        className="marquee-track"
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="marquee-group" style={groupStyle}>
          {children}
        </div>
        <div className="marquee-group" style={groupStyle} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
