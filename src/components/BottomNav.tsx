import { Building2, Home, LayoutGrid, Mail, PlusCircle } from "lucide-react";
import { motion } from "motion/react";
import type { AppRoute } from "./Header";
import type { WebAppTab } from "../pages/WebAppPage";

interface BottomNavProps {
  currentRoute: AppRoute;
  activeWebAppTab: WebAppTab;
  onNavigate: (route: AppRoute, sectionId?: string, webAppTab?: WebAppTab) => void;
}

export function BottomNav({
  currentRoute,
  activeWebAppTab,
  onNavigate,
}: BottomNavProps) {
  const navItems: Array<{
    id: string;
    label: string;
    route: AppRoute;
    tab?: WebAppTab;
    icon: typeof Home;
    isActive: boolean;
  }> = [
    {
      id: "home",
      label: "المبادرة",
      route: "/",
      icon: Home,
      isActive: currentRoute === "/",
    },
    {
      id: "gallery",
      label: "المعرض",
      route: "/app",
      tab: "gallery",
      icon: LayoutGrid,
      isActive: currentRoute === "/app" && activeWebAppTab === "gallery",
    },
    {
      id: "donor",
      label: "تبرع",
      route: "/app",
      tab: "donor",
      icon: PlusCircle,
      isActive: currentRoute === "/app" && activeWebAppTab === "donor",
    },
    {
      id: "charity",
      label: "الجمعية",
      route: "/app",
      tab: "charity",
      icon: Building2,
      isActive: currentRoute === "/app" && activeWebAppTab === "charity",
    },
    {
      id: "contact",
      label: "اتصل بنا",
      route: "/contact",
      icon: Mail,
      isActive: currentRoute === "/contact",
    },
  ];

  return (
    <nav
      aria-label="التنقل السريع للهاتف"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-t border-[#E7DEC9] pb-safe shadow-[0_-4px_18px_rgba(17,42,31,0.06)]"
    >
      <div className="grid grid-cols-5 max-w-xl mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              type="button"
              whileTap={{ scale: 0.93 }}
              onClick={() => onNavigate(item.route, undefined, item.tab)}
              aria-current={item.isActive ? "page" : undefined}
              className={`relative min-h-[58px] flex flex-col items-center justify-center gap-1 px-1 py-1.5 transition-colors cursor-pointer ${
                item.isActive
                  ? "text-[#1B4332] font-bold"
                  : "text-[#64756B] hover:text-[#1B4332] font-medium"
              }`}
            >
              {item.isActive && (
                <motion.span
                  layoutId="mobile-bottom-nav-indicator"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute top-0 inset-x-3 h-[3px] rounded-b-full bg-[#C8962E]"
                  aria-hidden="true"
                />
              )}
              <Icon
                className={`w-5 h-5 transition-transform ${
                  item.isActive ? "text-[#1B4332] scale-105" : ""
                }`}
                aria-hidden="true"
              />
              <span className="text-[11px] leading-tight whitespace-nowrap">
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
