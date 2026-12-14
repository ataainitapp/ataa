/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { Footer } from "./components/Footer";
import { Header, type AppRoute, type HomeSection } from "./components/Header";
import { BackToTopButton } from "./components/ScrollEnhancements";
import { APP_BASE_PATH, getRouteHref } from "./config/siteConfig";
import { ContactPage } from "./pages/ContactPage";
import { DownloadPage } from "./pages/DownloadPage";
import { HomePage } from "./pages/HomePage";

function resolveRouteFromPath(pathname: string): AppRoute {
  let stripped = pathname;
  if (APP_BASE_PATH && stripped.startsWith(APP_BASE_PATH)) {
    stripped = stripped.slice(APP_BASE_PATH.length) || "/";
  }
  const normalized = stripped.replace(/\/+$/, "") || "/";
  if (normalized === "/download") return "/download";
  if (normalized === "/contact") return "/contact";
  return "/";
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    resolveRouteFromPath(window.location.pathname)
  );
  const [activeHomeSection, setActiveHomeSection] = useState<HomeSection>("top");

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(resolveRouteFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 80);
      });
    }
  }, []);

  // Scroll-spy for home page sections so Header underline tracks user position smoothly
  useEffect(() => {
    if (currentRoute !== "/") {
      setActiveHomeSection("top");
      return;
    }

    const handleScrollSpy = () => {
      const journeyEl = document.getElementById("journey");
      const aboutEl = document.getElementById("about");
      const scrollY = window.scrollY + 140;

      if (journeyEl && scrollY >= journeyEl.offsetTop) {
        setActiveHomeSection("journey");
      } else if (aboutEl && scrollY >= aboutEl.offsetTop) {
        setActiveHomeSection("about");
      } else {
        setActiveHomeSection("top");
      }
    };

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, [currentRoute]);

  const handleNavigate = (route: AppRoute, sectionId?: string) => {
    const targetUrl = getRouteHref(route, sectionId);
    const currentFull = `${window.location.pathname}${window.location.hash}`;
    if (currentFull !== targetUrl) {
      window.history.pushState({}, "", targetUrl);
    }
    setCurrentRoute(route);

    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#17221C]">
        <Header
          currentRoute={currentRoute}
          activeHomeSection={activeHomeSection}
          onNavigate={handleNavigate}
        />

        <main className="flex-1">
          {currentRoute === "/download" && <DownloadPage onNavigate={handleNavigate} />}
          {currentRoute === "/contact" && <ContactPage />}
          {currentRoute === "/" && <HomePage onNavigate={handleNavigate} />}
        </main>

        <Footer onNavigate={handleNavigate} />
        <BackToTopButton />
      </div>
    </MotionConfig>
  );
}
