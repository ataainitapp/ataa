import { useEffect, useState } from "react";
import { LayoutGrid, Menu, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { getRouteHref } from "../config/siteConfig";
import type { WebAppTab } from "../pages/WebAppPage";
import { EASE_SETTLE } from "./MotionPrimitives";
import { ScrollProgressBar } from "./ScrollEnhancements";

export type AppRoute = "/" | "/app" | "/contact";
export type HomeSection = "top" | "about" | "journey";

interface HeaderProps {
  currentRoute: AppRoute;
  activeHomeSection?: HomeSection;
  activeRoleSummary?: string | null;
  onNavigate: (route: AppRoute, sectionId?: string, webAppTab?: WebAppTab) => void;
}

export function Header({
  currentRoute,
  activeHomeSection = "top",
  activeRoleSummary = null,
  onNavigate,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (
    route: AppRoute,
    sectionId?: string,
    webAppTab?: WebAppTab
  ) => {
    setMobileOpen(false);
    onNavigate(route, sectionId, webAppTab);
  };

  const isHomeTop = currentRoute === "/" && activeHomeSection === "top";
  const isHomeAbout = currentRoute === "/" && activeHomeSection === "about";
  const isHomeJourney = currentRoute === "/" && activeHomeSection === "journey";

  const subLabel =
    activeRoleSummary ||
    (currentRoute === "/app"
      ? "منصة التبرعات والجمعيات"
      : currentRoute === "/contact"
        ? "التواصل الرسمي"
        : "تبرع يصل إلى من يحتاجه");

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E7DEC9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-15 sm:h-16 flex items-center justify-between gap-3 md:gap-5 lg:gap-8">
        {/* Zone 1: Brand Wordmark + Active Context/Role Sub-label */}
        <a
          href={getRouteHref("/")}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("/");
          }}
          className="flex items-center gap-2.5 min-w-0 py-1 group"
        >
          <span
            className="text-2xl font-bold tracking-tight text-[#1B4332] whitespace-nowrap shrink-0 group-hover:text-[#23533E] transition-colors"
            style={{ fontFamily: "var(--font-display)" }}
          >
            عطاء
          </span>
          <span
            className="hidden xs:inline-block sm:inline-block text-[11px] sm:text-xs font-medium text-[#4A5B51] border-r border-[#E7DEC9] pr-2.5 truncate max-w-[175px] sm:max-w-[230px]"
            title={subLabel}
          >
            {subLabel}
          </span>
        </a>

        {/* Zone 2: Clean Desktop Navigation Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-[13px] lg:text-sm font-medium text-[#33433A]"
        >
          <a
            href={getRouteHref("/")}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("/");
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              isHomeTop
                ? "border-[#C8962E] text-[#1B4332] font-semibold"
                : "border-transparent hover:text-[#1B4332] hover:border-[#CFE0D5]"
            }`}
          >
            الرئيسية
          </a>
          <a
            href={getRouteHref("/", "about")}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("/", "about");
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              isHomeAbout
                ? "border-[#C8962E] text-[#1B4332] font-semibold"
                : "border-transparent hover:text-[#1B4332] hover:border-[#CFE0D5]"
            }`}
          >
            عن المبادرة
          </a>
          <a
            href={getRouteHref("/", "journey")}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("/", "journey");
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              isHomeJourney
                ? "border-[#C8962E] text-[#1B4332] font-semibold"
                : "border-transparent hover:text-[#1B4332] hover:border-[#CFE0D5]"
            }`}
          >
            رحلة التبرع
          </a>
          <a
            href={getRouteHref("/contact")}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("/contact");
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              currentRoute === "/contact"
                ? "border-[#C8962E] text-[#1B4332] font-semibold"
                : "border-transparent hover:text-[#1B4332] hover:border-[#CFE0D5]"
            }`}
          >
            اتصل بنا
          </a>
        </nav>

        {/* Zone 3: Quick Web App Action + Mobile Shortcut Drawer Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              handleLinkClick("/app", undefined, currentRoute === "/app" ? "donor" : "gallery")
            }
            className={`inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 lg:px-5 py-2 min-h-[38px] sm:min-h-[40px] text-xs lg:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              currentRoute === "/app"
                ? "bg-[#C8962E] text-[#112A1F] hover:bg-[#D8AC4D]"
                : "bg-[#1B4332] text-[#FAF7F0] hover:bg-[#23533E]"
            }`}
          >
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            <span>{currentRoute === "/app" ? "أضف تبرعاً" : "تطبيق الويب"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E7DEC9] text-[#1B4332] hover:bg-[#F3EDE0] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Reading Progress Bar */}
      <ScrollProgressBar />

      {/* Mobile Compact App Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="md:hidden fixed inset-0 top-[60px] z-30 bg-[#112A1F]/35"
              aria-hidden="true"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: EASE_SETTLE }}
              className="md:hidden relative z-40 border-t border-[#E7DEC9] bg-[#FAF7F0] px-4 py-4 shadow-md"
            >
              <nav
                className="flex flex-col gap-1.5 text-sm font-medium text-[#17221C]"
                aria-label="قائمة الجوال المختصرة"
              >
                <a
                  href={getRouteHref("/")}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick("/");
                  }}
                  className={`px-3.5 min-h-[42px] flex items-center rounded-lg transition-colors ${
                    isHomeTop
                      ? "bg-[#E5EFE8] text-[#1B4332] font-semibold"
                      : "hover:bg-[#F3EDE0]"
                  }`}
                >
                  الرئيسية والتعريف
                </a>
                <a
                  href={getRouteHref("/", "about")}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick("/", "about");
                  }}
                  className={`px-3.5 min-h-[42px] flex items-center rounded-lg transition-colors ${
                    isHomeAbout
                      ? "bg-[#E5EFE8] text-[#1B4332] font-semibold"
                      : "hover:bg-[#F3EDE0]"
                  }`}
                >
                  الرؤية والأهداف
                </a>
                <a
                  href={getRouteHref("/", "journey")}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick("/", "journey");
                  }}
                  className={`px-3.5 min-h-[42px] flex items-center rounded-lg transition-colors ${
                    isHomeJourney
                      ? "bg-[#E5EFE8] text-[#1B4332] font-semibold"
                      : "hover:bg-[#F3EDE0]"
                  }`}
                >
                  رحلة التبرع (8 خطوات)
                </a>
                <button
                  type="button"
                  onClick={() => handleLinkClick("/app", undefined, "admin")}
                  className="px-3.5 min-h-[42px] flex items-center gap-2 rounded-lg text-right hover:bg-[#F3EDE0] text-[#1B4332] font-medium cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-[#B38222]" aria-hidden="true" />
                  <span>بوابة إدارة «عطاء»</span>
                </button>
                <a
                  href={getRouteHref("/contact")}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick("/contact");
                  }}
                  className={`px-3.5 min-h-[42px] flex items-center rounded-lg transition-colors ${
                    currentRoute === "/contact"
                      ? "bg-[#E5EFE8] text-[#1B4332] font-semibold"
                      : "hover:bg-[#F3EDE0]"
                  }`}
                >
                  اتصل بنا
                </a>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
