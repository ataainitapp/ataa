/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { BottomNav } from "./components/BottomNav";
import { Footer } from "./components/Footer";
import { Header, type AppRoute, type HomeSection } from "./components/Header";
import { BackToTopButton } from "./components/ScrollEnhancements";
import { APP_BASE_PATH, getRouteHref } from "./config/siteConfig";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { WebAppPage, type WebAppTab } from "./pages/WebAppPage";
import { useAtaaStore } from "./store/ataaStore";
import { isAdminSessionActive, setAdminSessionActive } from "./utils/adminAuth";

function resolveRouteFromPath(pathname: string): AppRoute {
  let stripped = pathname;
  if (APP_BASE_PATH && stripped.startsWith(APP_BASE_PATH)) {
    stripped = stripped.slice(APP_BASE_PATH.length) || "/";
  }
  const normalized = stripped.replace(/\/+$/, "") || "/";
  if (normalized === "/app") return "/app";
  if (normalized === "/contact") return "/contact";
  return "/";
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    resolveRouteFromPath(window.location.pathname)
  );
  const [activeWebAppTab, setActiveWebAppTab] = useState<WebAppTab>("gallery");
  const [activeHomeSection, setActiveHomeSection] = useState<HomeSection>("top");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    isAdminSessionActive()
  );

  const store = useAtaaStore();

  const handleAdminLoginSuccess = () => {
    setAdminSessionActive(true);
    setIsAdminAuthenticated(true);
  };

  const handleAdminLogout = () => {
    setAdminSessionActive(false);
    setIsAdminAuthenticated(false);
  };

  const activeRoleSummary = useMemo(() => {
    if (isAdminAuthenticated && currentRoute === "/app" && activeWebAppTab === "admin") {
      return "إدارة «عطاء» · متصل";
    }
    const activeCharity = store.state.activeCharityId
      ? store.state.charities.find((c) => c.id === store.state.activeCharityId) || null
      : null;
    if (activeCharity) {
      return activeCharity.status === "مفعّلة ومعتمدة"
        ? `${activeCharity.name}`
        : `${activeCharity.name} (قيد المراجعة)`;
    }
    if (store.state.donorSession) {
      return `المتبرع: ${store.state.donorSession.name}`;
    }
    if (isAdminAuthenticated) {
      return "جلسة الإدارة نشطة";
    }
    return null;
  }, [
    activeWebAppTab,
    currentRoute,
    isAdminAuthenticated,
    store.state.activeCharityId,
    store.state.charities,
    store.state.donorSession,
  ]);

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

  const handleNavigate = (
    route: AppRoute,
    sectionId?: string,
    webAppTab?: WebAppTab
  ) => {
    const targetUrl = getRouteHref(route, sectionId);
    const currentFull = `${window.location.pathname}${window.location.hash}`;
    if (currentFull !== targetUrl) {
      window.history.pushState({}, "", targetUrl);
    }
    setCurrentRoute(route);
    if (webAppTab) {
      setActiveWebAppTab(webAppTab);
    }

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
          activeRoleSummary={activeRoleSummary}
          onNavigate={handleNavigate}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {currentRoute === "/app" && (
              <WebAppPage
                key="route-app"
                activeTab={activeWebAppTab}
                onChangeTab={setActiveWebAppTab}
                isAdminAuthenticated={isAdminAuthenticated}
                onAdminLoginSuccess={handleAdminLoginSuccess}
                onAdminLogout={handleAdminLogout}
                store={store}
                onNavigate={handleNavigate}
              />
            )}
            {currentRoute === "/contact" && <ContactPage key="route-contact" />}
            {currentRoute === "/" && (
              <HomePage key="route-home" onNavigate={handleNavigate} />
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
        <BackToTopButton />
        <BottomNav
          currentRoute={currentRoute}
          activeWebAppTab={activeWebAppTab}
          onNavigate={handleNavigate}
        />
      </div>
    </MotionConfig>
  );
}
