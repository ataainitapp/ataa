import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { getRouteHref } from "../config/siteConfig";
import { ScrollProgressBar } from "./ScrollEnhancements";

export type AppRoute = "/" | "/download" | "/contact";
export type HomeSection = "top" | "about" | "journey";

interface HeaderProps {
  currentRoute: AppRoute;
  activeHomeSection?: HomeSection;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

export function Header({
  currentRoute,
  activeHomeSection = "top",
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

  const handleLinkClick = (route: AppRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(route, sectionId);
  };

  const isHomeTop = currentRoute === "/" && activeHomeSection === "top";
  const isHomeAbout = currentRoute === "/" && activeHomeSection === "about";
  const isHomeJourney = currentRoute === "/" && activeHomeSection === "journey";

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-sm border-b border-[#E7DEC9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-5 lg:gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href={getRouteHref("/")}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("/");
          }}
          className="text-2xl font-bold tracking-tight text-[#1B4332] whitespace-nowrap shrink-0 hover:text-[#23533E] transition-colors py-1"
          style={{ fontFamily: "var(--font-display)" }}
        >
          عطاء
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-4 lg:gap-7 text-[13px] lg:text-sm font-medium text-[#33433A]"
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
            href={getRouteHref("/download")}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("/download");
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              currentRoute === "/download"
                ? "border-[#C8962E] text-[#1B4332] font-semibold"
                : "border-transparent hover:text-[#1B4332] hover:border-[#CFE0D5]"
            }`}
          >
            التطبيق التجريبي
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

        {/* Zone 3: Single primary action + mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick("/download")}
            className="hidden sm:inline-flex items-center justify-center px-4 lg:px-5 py-2.5 min-h-[40px] text-xs lg:text-sm font-medium rounded-lg bg-[#1B4332] text-[#FAF7F0] hover:bg-[#23533E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            تحميل التجريبي
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E7DEC9] text-[#1B4332] hover:bg-[#F3EDE0] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Reading Progress Bar */}
      <ScrollProgressBar />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 top-16 z-30 bg-[#112A1F]/30"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <div className="md:hidden relative z-40 border-t border-[#E7DEC9] bg-[#FAF7F0] px-4 py-4 shadow-md">
            <nav
              className="flex flex-col gap-1.5 text-base font-medium text-[#17221C]"
              aria-label="قائمة الجوال"
            >
              <a
                href={getRouteHref("/")}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("/");
                }}
                className={`px-3.5 min-h-[44px] flex items-center rounded-lg transition-colors ${
                  isHomeTop
                    ? "bg-[#E5EFE8] text-[#1B4332] font-semibold"
                    : "hover:bg-[#F3EDE0]"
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
                className={`px-3.5 min-h-[44px] flex items-center rounded-lg transition-colors ${
                  isHomeAbout
                    ? "bg-[#E5EFE8] text-[#1B4332] font-semibold"
                    : "hover:bg-[#F3EDE0]"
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
                className={`px-3.5 min-h-[44px] flex items-center rounded-lg transition-colors ${
                  isHomeJourney
                    ? "bg-[#E5EFE8] text-[#1B4332] font-semibold"
                    : "hover:bg-[#F3EDE0]"
                }`}
              >
                رحلة التبرع
              </a>
              <a
                href={getRouteHref("/download")}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("/download");
                }}
                className={`px-3.5 min-h-[44px] flex items-center rounded-lg transition-colors ${
                  currentRoute === "/download"
                    ? "bg-[#E5EFE8] text-[#1B4332] font-semibold"
                    : "hover:bg-[#F3EDE0]"
                }`}
              >
                التطبيق التجريبي
              </a>
              <a
                href={getRouteHref("/contact")}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("/contact");
                }}
                className={`px-3.5 min-h-[44px] flex items-center rounded-lg transition-colors ${
                  currentRoute === "/contact"
                    ? "bg-[#E5EFE8] text-[#1B4332] font-semibold"
                    : "hover:bg-[#F3EDE0]"
                }`}
              >
                اتصل بنا
              </a>

              <div className="pt-3 mt-2 border-t border-[#E7DEC9] sm:hidden">
                <button
                  type="button"
                  onClick={() => handleLinkClick("/download")}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>تحميل التطبيق التجريبي</span>
                </button>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
