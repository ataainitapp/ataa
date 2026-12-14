import {
  ArrowRight,
  Building2,
  LayoutGrid,
  Lock,
  RotateCcw,
  ShieldCheck,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_SETTLE, PageTransition } from "../components/MotionPrimitives";
import { PublicGalleryView } from "../components/webapp/PublicGalleryView";
import { DonorPortalView } from "../components/webapp/DonorPortalView";
import { CharityPortalView } from "../components/webapp/CharityPortalView";
import { AdminPortalView } from "../components/webapp/AdminPortalView";
import { AdminLoginCard } from "../components/webapp/AdminLoginCard";
import type { AppRoute } from "../components/Header";
import type { useAtaaStore } from "../store/ataaStore";

export type WebAppTab = "gallery" | "donor" | "charity" | "admin";

type StoreHookReturn = ReturnType<typeof useAtaaStore>;

interface WebAppPageProps {
  activeTab: WebAppTab;
  onChangeTab: (tab: WebAppTab) => void;
  isAdminAuthenticated: boolean;
  onAdminLoginSuccess: () => void;
  onAdminLogout: () => void;
  store: StoreHookReturn;
  onNavigate: (route: AppRoute, sectionId?: string, webAppTab?: WebAppTab) => void;
}

export function WebAppPage({
  activeTab,
  onChangeTab,
  isAdminAuthenticated,
  onAdminLoginSuccess,
  onAdminLogout,
  store,
  onNavigate,
}: WebAppPageProps) {
  const {
    state,
    resetDemoData,
    loginDonor,
    logoutDonor,
    addOffer,
    registerCharity,
    loginCharity,
    logoutCharity,
    addCharityNeed,
    updateCharityNeed,
    claimOfferAsCharity,
    pledgeToCharityNeed,
    respondToRequest,
    reviewCharity,
    updateOfferStatus,
    addReport,
    resolveReport,
  } = store;

  const activeCharity = state.activeCharityId
    ? state.charities.find((c) => c.id === state.activeCharityId) || null
    : null;

  return (
    <PageTransition>
      {/* Mobile-First Web App Workspace Bar */}
      <section className="bg-[#E5EFE8] border-b border-[#CFE0D5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-4 sm:space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5B51]">
                <span className="font-semibold text-[#1B4332]">تطبيق الويب التفاعلي</span>
                <span aria-hidden="true">·</span>
                <span>تجربة فورية متكاملة على الجوال والمتصفح</span>
              </div>
              <h1
                className="text-xl sm:text-3xl font-bold text-[#1B4332]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                منصة «عطاء» للعمل الخيري المنظم
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={resetDemoData}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CFE0D5] bg-[#FAF7F0] text-xs font-medium text-[#33433A] hover:bg-[#F3EDE0] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>إعادة ضبط البيانات</span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onNavigate("/")}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1B4332]/25 text-xs font-semibold text-[#1B4332] hover:bg-[#FAF7F0] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                <span>التعريف بالمبادرة</span>
              </motion.button>
            </div>
          </div>

          {/* 4 Role/Workspace Segmented Cards */}
          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2.5"
            role="tablist"
            aria-label="بوابات تطبيق الويب"
          >
            <motion.button
              type="button"
              role="tab"
              aria-selected={activeTab === "gallery"}
              whileTap={{ scale: 0.97 }}
              onClick={() => onChangeTab("gallery")}
              className={`min-h-[46px] flex items-center justify-center sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "gallery"
                  ? "bg-[#1B4332] border-[#1B4332] text-[#FAF7F0] shadow-xs"
                  : "bg-[#FAF7F0] border-[#CFE0D5] text-[#1B4332] hover:bg-[#F3EDE0]"
              }`}
            >
              <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>المعرض العام</span>
            </motion.button>

            <motion.button
              type="button"
              role="tab"
              aria-selected={activeTab === "donor"}
              whileTap={{ scale: 0.97 }}
              onClick={() => onChangeTab("donor")}
              className={`min-h-[46px] flex items-center justify-center sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "donor"
                  ? "bg-[#1B4332] border-[#1B4332] text-[#FAF7F0] shadow-xs"
                  : "bg-[#FAF7F0] border-[#CFE0D5] text-[#1B4332] hover:bg-[#F3EDE0]"
              }`}
            >
              <User className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>بوابة المتبرع</span>
            </motion.button>

            <motion.button
              type="button"
              role="tab"
              aria-selected={activeTab === "charity"}
              whileTap={{ scale: 0.97 }}
              onClick={() => onChangeTab("charity")}
              className={`min-h-[46px] flex items-center justify-center sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "charity"
                  ? "bg-[#1B4332] border-[#1B4332] text-[#FAF7F0] shadow-xs"
                  : "bg-[#FAF7F0] border-[#CFE0D5] text-[#1B4332] hover:bg-[#F3EDE0]"
              }`}
            >
              <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>الجمعية الخيرية</span>
            </motion.button>

            <motion.button
              type="button"
              role="tab"
              aria-selected={activeTab === "admin"}
              whileTap={{ scale: 0.97 }}
              onClick={() => onChangeTab("admin")}
              className={`min-h-[46px] flex items-center justify-center sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "admin"
                  ? "bg-[#1B4332] border-[#1B4332] text-[#FAF7F0] shadow-xs"
                  : "bg-[#FAF7F0] border-[#CFE0D5] text-[#1B4332] hover:bg-[#F3EDE0]"
              }`}
            >
              {isAdminAuthenticated ? (
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>إدارة «عطاء»</span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Active Workspace Viewport with Smooth Screen Transition */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_SETTLE }}
          >
            {activeTab === "gallery" && (
              <PublicGalleryView
                offers={state.offers}
                needs={state.needs}
                requests={state.requests}
                charities={state.charities}
                activeCharity={activeCharity}
                donorSession={state.donorSession}
                onClaimOffer={claimOfferAsCharity}
                onPledgeNeed={pledgeToCharityNeed}
                onSubmitReport={addReport}
                onSwitchToRole={(tab) => onChangeTab(tab)}
              />
            )}

            {activeTab === "donor" && (
              <DonorPortalView
                donorSession={state.donorSession}
                offers={state.offers}
                requests={state.requests}
                charities={state.charities}
                onLogin={loginDonor}
                onLogout={logoutDonor}
                onAddOffer={addOffer}
              />
            )}

            {activeTab === "charity" && (
              <CharityPortalView
                charities={state.charities}
                activeCharity={activeCharity}
                needs={state.needs}
                offers={state.offers}
                requests={state.requests}
                onLoginCharity={loginCharity}
                onLogoutCharity={logoutCharity}
                onRegisterCharity={registerCharity}
                onAddNeed={addCharityNeed}
                onUpdateNeed={updateCharityNeed}
                onClaimOffer={claimOfferAsCharity}
                onRespondRequest={respondToRequest}
              />
            )}

            {activeTab === "admin" &&
              (isAdminAuthenticated ? (
                <AdminPortalView
                  charities={state.charities}
                  offers={state.offers}
                  needs={state.needs}
                  requests={state.requests}
                  reports={state.reports}
                  onReviewCharity={reviewCharity}
                  onUpdateOfferStatus={updateOfferStatus}
                  onResolveReport={resolveReport}
                  onLogout={onAdminLogout}
                />
              ) : (
                <AdminLoginCard onSuccess={onAdminLoginSuccess} />
              ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </PageTransition>
  );
}
