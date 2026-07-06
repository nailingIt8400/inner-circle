import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { NAVIGATION_ITEMS } from "../data";
import type { NavigationItem } from "../types";

interface HeaderProps {
  activeSectionId: string;
  onNavigate: (item: NavigationItem) => void;
}

export default function Header({ activeSectionId, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavigate = (item: NavigationItem) => {
    setMobileOpen(false);
    onNavigate(item);
  };

  return (
    <>
      <div className="absolute top-4 left-4 right-4 sm:top-8 sm:left-8 sm:right-8 md:top-[64px] md:left-[64px] md:right-[64px] flex items-center justify-between z-40">
        {/* Logo group */}
        <button
          onClick={() =>
            handleNavigate({
              id: "hero",
              label: "Hero",
              scrollRatio: 0,
            })
          }
          className="flex items-center gap-3 cursor-pointer"
          aria-label="Go to top"
        >
          <Logo className="text-white" />
          <div className="hidden sm:block">
            <p className="font-manrope font-normal tracking-wide text-[12px] leading-[16px] text-white">
              Full Workflow Automation.
            </p>
            <p className="font-manrope font-normal tracking-wide text-[12px] leading-[16px] text-white">
              We Manage Everything. You
            </p>
            <p className="font-manrope font-normal tracking-wide text-[12px] leading-[16px] text-white">
              Unwind.
            </p>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAVIGATION_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item)}
              className="font-manrope font-medium text-[12px] leading-[16px] tracking-wider text-white px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all duration-300"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile burger */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-[#11010a]/98 backdrop-blur-xl z-30 flex flex-col pt-24 md:hidden">
          {NAVIGATION_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item)}
              className={
                "font-michroma text-[16px] uppercase tracking-widest py-4 px-6 border-b border-white/5 text-left w-full " +
                (activeSectionId === item.id
                  ? "text-[#FF005E] font-semibold"
                  : "text-white")
              }
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
