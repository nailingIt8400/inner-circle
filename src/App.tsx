import { useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import VideoScrubber from "./components/VideoScrubber";
import ScrollExitSplitText from "./components/ScrollExitSplitText";
import SoapTiles from "./components/SoapTiles";
import SecondVideoScrubber from "./components/SecondVideoScrubber";
import CylindricalTextDrum from "./components/CylindricalTextDrum";
import Marquee from "./components/Marquee";
import { GoogleWordmark, GithubWordmark } from "./components/Logos";
import type { NavigationItem } from "./types";

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));
const clamp01 = (v: number) => clamp(v, 0, 1);

function updateActiveSection(progress: number): string {
  if (progress < 0.18) return "hero";
  if (progress < 0.45) return "projects";
  if (progress < 0.68) return "expertise";
  if (progress < 1.15) return "about";
  return "contact";
}

const easeInOutCubic = (p: number) =>
  p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

export default function App() {
  const scrollProgressRef = useRef(0);
  const lerpedRef = useRef(0);
  const navAnimRef = useRef(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lerpedScrollProgress, setLerpedScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState("hero");

  // Gesture controller
  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      navAnimRef.current = false;
      scrollProgressRef.current = clamp(
        scrollProgressRef.current + e.deltaY * 0.0006,
        0,
        3.5
      );
    };
    let lastTouchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      navAnimRef.current = false;
      lastTouchY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      navAnimRef.current = false;
      const current = e.touches[0].clientY;
      const delta = lastTouchY - current;
      lastTouchY = current;
      scrollProgressRef.current = clamp(
        scrollProgressRef.current + delta * 0.0015,
        0,
        3.5
      );
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  // rAF lerp loop
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const target = scrollProgressRef.current;
      const cur = lerpedRef.current;
      const next = cur + (target - cur) * 0.08;
      if (Math.abs(target - cur) > 0.0001) {
        lerpedRef.current = next;
        setLerpedScrollProgress(next);
        setScrollProgress(target);
        const section = updateActiveSection(next);
        setActiveSectionId((prev) => (prev !== section ? section : prev));
      } else if (lerpedRef.current !== target) {
        lerpedRef.current = target;
        setLerpedScrollProgress(target);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleNavigateToSection = (item: NavigationItem) => {
    const start = scrollProgressRef.current;
    const end = item.scrollRatio;
    if (Math.abs(end - start) < 0.0001) return;
    const duration = 1200;
    const startTime = performance.now();
    navAnimRef.current = true;
    const step = (now: number) => {
      if (!navAnimRef.current) return;
      const t = Math.min(1, (now - startTime) / duration);
      const e = easeInOutCubic(t);
      scrollProgressRef.current = start + (end - start) * e;
      const section = updateActiveSection(scrollProgressRef.current);
      setActiveSectionId((prev) => (prev !== section ? section : prev));
      if (t < 1) requestAnimationFrame(step);
      else navAnimRef.current = false;
    };
    requestAnimationFrame(step);
  };

  const secondScreenProgress = clamp01((lerpedScrollProgress - 1.15) / 0.5);
  const easedRisingProgress = 1 - Math.pow(1 - secondScreenProgress, 3);
  const smoothBlurAmount =
    Math.sin(secondScreenProgress * (Math.PI / 2)) * 64;

  // Reference scrollProgress to satisfy potential future use; value flows via refs
  void scrollProgress;

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#FF005E] text-white">
      <div className="relative w-full h-full overflow-hidden">
        {/* FIRST SCREEN */}
        <div
          className="absolute inset-0 w-full h-full z-10 transition-transform duration-[100ms] ease-out"
          style={{
            filter:
              secondScreenProgress > 0 ? `blur(${smoothBlurAmount}px)` : "none",
          }}
        >
          <VideoScrubber scrollProgress={Math.min(1, lerpedScrollProgress)} />

          <div className="absolute bottom-[40px] left-[1%] right-[1%] w-[98%] pointer-events-none z-20 select-none flex justify-center items-center">
            <ScrollExitSplitText
              scrollProgress={Math.min(1, lerpedScrollProgress)}
              containerClassName="w-full text-[10.4vw] leading-none font-michroma font-normal uppercase text-white whitespace-nowrap text-center transition-all duration-300 will-change-transform"
              style={{ letterSpacing: "-0.07em" }}
            >
              INNER CIRCLE
            </ScrollExitSplitText>
          </div>

          <SoapTiles scrollProgress={lerpedScrollProgress} />
        </div>

        <Header
          activeSectionId={activeSectionId}
          onNavigate={handleNavigateToSection}
        />

        {/* SECOND SCREEN */}
        <div
          className="absolute bottom-0 left-0 w-full h-full bg-[#11010a] rounded-t-[48px] overflow-hidden z-40"
          style={{
            transform: `translateY(${(1 - easedRisingProgress) * 100}%)`,
            visibility: secondScreenProgress > 0 ? "visible" : "hidden",
            willChange: "transform",
          }}
        >
          <div className="absolute top-5 left-1/2 -translate-x-1/2 w-16 h-[5px] bg-white rounded-full z-50 pointer-events-none" />
          <SecondVideoScrubber scrollProgress={lerpedScrollProgress} />
          <CylindricalTextDrum scrollProgress={lerpedScrollProgress} />

          <div className="absolute bottom-8 sm:bottom-12 md:bottom-16 left-0 w-full sm:w-[65%] md:w-[60%] pl-6 sm:pl-12 md:pl-20 pr-6 sm:pr-12 md:pr-16 z-50 pointer-events-auto">
            <div className="w-full border-t border-white/[0.08] pt-6">
              <Marquee gap="80px" speed={25} fade>
                <GoogleWordmark key="google" size={100} />
                <GithubWordmark key="github" size={100} />
                <img
                  key="voiceflow"
                  src="https://raw.githubusercontent.com/dsMagnatov/Acreage-landing-assets/refs/heads/main/voiceflow-logo-svg-150px.svg"
                  alt="Voiceflow"
                  className="h-6 w-auto object-contain brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                <img
                  key="zendesk"
                  src="https://raw.githubusercontent.com/dsMagnatov/Acreage-landing-assets/refs/heads/main/zendesk-logo-svg-150px.svg"
                  alt="Zendesk"
                  className="h-6 w-auto object-contain brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                <img
                  key="pendo"
                  src="https://raw.githubusercontent.com/dsMagnatov/Acreage-landing-assets/refs/heads/main/pendo-logo-svg-150px.svg"
                  alt="Pendo"
                  className="h-6 w-auto object-contain brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                <img
                  key="glide"
                  src="https://raw.githubusercontent.com/dsMagnatov/Acreage-landing-assets/refs/heads/main/glide-logo-svg-150px.svg"
                  alt="Glide"
                  className="h-6 w-auto object-contain brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                <img
                  key="canva"
                  src="https://raw.githubusercontent.com/dsMagnatov/Acreage-landing-assets/refs/heads/main/canva-logo-svg-150px.svg"
                  alt="Canva"
                  className="h-6 w-auto object-contain brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </Marquee>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
