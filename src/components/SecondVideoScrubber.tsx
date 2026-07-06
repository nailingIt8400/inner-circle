import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const VIDEO_URL =
  "https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/cloudinarry%20to%20cloudflare/2026060218225-v_kcy5rl.mp4";

const DRUM_START = 1.45;
const DRUM_END = 3.5;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export default function SecondVideoScrubber({ scrollProgress }: { scrollProgress: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const currentTimeRef = useRef(0);
  const [isLoaded, setIsLoaded] = useState(false);

  progressRef.current = scrollProgress;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const duration =
        video.duration && isFinite(video.duration) ? video.duration : 4.2;
      const drum = clamp01((progressRef.current - DRUM_START) / (DRUM_END - DRUM_START));
      const target = drum * duration;
      currentTimeRef.current += (target - currentTimeRef.current) * 0.15;
      const current = currentTimeRef.current;
      if (!video.seeking && Math.abs(video.currentTime - current) > 0.01) {
        try {
          video.currentTime = current;
        } catch {
          /* seek may throw if not ready */
        }
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const onMove = (e: MouseEvent) => {
      const mx = e.clientX / window.innerWidth - 0.5;
      const my = e.clientY / window.innerHeight - 0.5;
      gsap.to(container, {
        x: -mx * 40,
        y: -my * 40,
        duration: 1.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full bg-[#11010a]">
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full will-change-transform"
        style={{ scale: "1.05" }}
      >
        <video
          ref={videoRef}
          src={VIDEO_URL}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          playsInline
          muted
          preload="auto"
          onLoadedData={() => setIsLoaded(true)}
          onCanPlay={() => setIsLoaded(true)}
        />
      </div>
      {!isLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#11010af4]">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-pink-500/20 animate-ping" />
            <div className="w-10 h-10 rounded-full border-4 border-pink-500/20 border-t-pink-500 animate-spin" />
          </div>
          <span className="font-manrope font-semibold text-[12px] uppercase tracking-[0.25em] text-pink-500 drop-shadow-[0_0_8px_rgba(234,31,99,0.4)]">
            LOADING DRUM STREAM...
          </span>
        </div>
      )}
    </div>
  );
}
