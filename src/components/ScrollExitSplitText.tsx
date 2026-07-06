import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";

interface ScrollExitSplitTextProps {
  scrollProgress: number;
  containerClassName?: string;
  style?: CSSProperties;
  children: string;
}

export default function ScrollExitSplitText({
  scrollProgress,
  containerClassName,
  style,
  children,
}: ScrollExitSplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const text = typeof children === "string" ? children : String(children ?? "");
  const words = text.split(" ");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const ctx = gsap.context(() => {
      const chars = gsap.utils.toArray<HTMLElement>(".char", container);
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(
        chars,
        {
          opacity: 1,
          yPercent: 0,
          y: 0,
          scaleY: 1,
          scaleX: 1,
          transformOrigin: "50% 0%",
        },
        {
          opacity: 0,
          yPercent: 300,
          y: "25vh",
          scaleY: 1.2,
          scaleX: 0.9,
          stagger: 0.03,
          ease: "power2.inOut",
        }
      );
      tlRef.current = tl;
    }, container);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    const p = Math.max(0, Math.min(1, scrollProgress));
    gsap.to(tl, {
      progress: p,
      duration: 0.6,
      ease: "power1.out",
      overwrite: "auto",
    });
  }, [scrollProgress]);

  return (
    <div ref={containerRef} className={containerClassName} style={style}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {word.split("").map((ch, ci) => (
            <span key={ci} className="char inline-block will-change-transform">
              {ch}
            </span>
          ))}
          {wi < words.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </div>
  );
}

