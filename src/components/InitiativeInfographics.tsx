import { useState, type KeyboardEvent } from "react";
import {
  BookmarkCheck,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  LayoutGrid,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Smartphone,
  Truck,
  UserCheck,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  DONATION_JOURNEY_STEPS,
  EXPANSION_ROADMAP,
  PLATFORM_STAKEHOLDERS,
} from "../data/initiativeData";

const EASE_SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const STAKEHOLDER_ICONS = [Users, Building2, Truck, UserCheck];

/**
 * 1. Interactive 4-Party Ecosystem Infographic
 * Visualizes how donors, registered charities, logistics, and operations connect around Ataa.
 */
export function EcosystemInfographic() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeParty = PLATFORM_STAKEHOLDERS[activeIndex];
  const ActiveIcon = STAKEHOLDER_ICONS[activeIndex];

  return (
    <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-5 sm:p-8 lg:p-10 shadow-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Visual Hub-and-Spoke Diagram */}
        <div className="lg:col-span-7">
          <div className="relative rounded-xl bg-[#E5EFE8]/55 border border-[#CFE0D5] p-5 sm:p-8">
            {/* Central Hub Indicator */}
            <div className="flex items-center justify-center mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-[#1B4332] text-[#FAF7F0] shadow-xs">
                <span
                  className="text-lg sm:text-xl font-bold"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  منصة عطاء
                </span>
                <span className="text-xs text-[#D8AC4D]">حلقة الوصل الموثوقة</span>
              </div>
            </div>

            {/* Connecting Flow Lines SVG (Desktop/Tablet) */}
            <div className="hidden sm:flex justify-center -mt-4 mb-4" aria-hidden="true">
              <svg
                viewBox="0 0 400 36"
                className="w-full max-w-md h-8 text-[#2D6A4F]/40"
                fill="none"
              >
                <path
                  d="M200 0 V18 M50 18 H350 M50 18 V36 M150 18 V36 M250 18 V36 M350 18 V36"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeDasharray="4 4"
                />
              </svg>
            </div>

            {/* 4 Interactive Nodes */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
              role="tablist"
              aria-label="أطراف المنصة الأربعة"
            >
              {PLATFORM_STAKEHOLDERS.map((party, idx) => {
                const Icon = STAKEHOLDER_ICONS[idx];
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={party.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex flex-col items-center justify-center text-center gap-2.5 p-4 rounded-xl border min-h-[104px] transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? "bg-[#1B4332] border-[#1B4332] text-[#FAF7F0] shadow-xs"
                        : "bg-[#FAF7F0] border-[#CFE0D5] text-[#1B4332] hover:bg-[#F3EDE0] hover:border-[#B38222]/50"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                        isSelected
                          ? "bg-[#C8962E] text-[#112A1F]"
                          : "bg-[#E5EFE8] text-[#1B4332]"
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-0.5">
                      <span
                        className={`block text-[11px] tabular-nums ${
                          isSelected ? "text-[#D8AC4D]" : "text-[#64756B]"
                        }`}
                      >
                        {party.index}
                      </span>
                      <span className="block text-xs sm:text-sm font-bold leading-snug">
                        {party.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Detail Spotlight */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeParty.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_SETTLE }}
              className="space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#E5EFE8] border border-[#CFE0D5] flex items-center justify-center text-[#1B4332] shrink-0">
                  <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#B38222]">
                    طرف {activeParty.index} · {activeParty.roleLabel}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1B4332]">
                    {activeParty.title}
                  </h3>
                </div>
              </div>

              <p className="text-base text-[#33433A] leading-relaxed">
                {activeParty.summary}
              </p>

              <ul className="space-y-2.5 pt-4 border-t border-[#E7DEC9] text-sm text-[#33433A]">
                {activeParty.actions.map((action, i) => (
                  <li key={action} className="flex items-center gap-3">
                    <span className="text-xs font-bold text-[#B38222] tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

const STEP_ICONS = [
  Smartphone,
  Camera,
  MapPin,
  Eye,
  BookmarkCheck,
  Truck,
  PackageCheck,
  CheckCircle2,
];

/**
 * 2. Interactive 8-Step Donation Journey Infographic
 * Lets visitors step through the 8 stages visually with progress bar, keyboard arrows, or full-map view.
 */
export function JourneyStepperInfographic() {
  const [activeStep, setActiveStep] = useState(0);
  const [showAllCompact, setShowAllCompact] = useState(false);

  const step = DONATION_JOURNEY_STEPS[activeStep];
  const StepIcon = STEP_ICONS[activeStep];
  const progressFraction = (activeStep + 1) / DONATION_JOURNEY_STEPS.length;

  const handleKeyNav = (e: KeyboardEvent<HTMLDivElement>) => {
    // In RTL, ArrowLeft advances forward and ArrowRight goes back
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveStep((prev) => Math.min(DONATION_JOURNEY_STEPS.length - 1, prev + 1));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveStep((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Toggle + Phase Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#DCE8E0]">
          <span>المراحل:</span>
          <span className="text-[#FAF7F0] font-medium">01–04 العرض والمراجعة</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#FAF7F0] font-medium">05–06 الحجز والتنسيق</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#FAF7F0] font-medium">07–08 الاستلام والإغلاق</span>
        </div>

        <button
          type="button"
          onClick={() => setShowAllCompact((prev) => !prev)}
          className="self-start sm:self-auto min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#2D6A4F] bg-[#112A1F] text-xs sm:text-sm font-medium text-[#FAF7F0] hover:bg-[#23533E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4 text-[#D8AC4D]" aria-hidden="true" />
          <span>{showAllCompact ? "العودة للعرض التفاعلي" : "عرض الخطوات الثماني معاً"}</span>
        </button>
      </div>

      {showAllCompact ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DONATION_JOURNEY_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            const isStepEight = idx === DONATION_JOURNEY_STEPS.length - 1;
            return (
              <motion.button
                key={item.number}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setActiveStep(idx);
                  setShowAllCompact(false);
                }}
                className={`text-right rounded-xl border p-5 space-y-2.5 transition-colors cursor-pointer ${
                  isStepEight
                    ? "bg-[#C8962E] border-[#D8AC4D] text-[#112A1F] shadow-sm"
                    : "bg-[#23533E]/70 border-[#2D6A4F] hover:border-[#C8962E] text-[#FAF7F0]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-sm font-bold tabular-nums ${
                      isStepEight ? "text-[#112A1F]" : "text-[#D8AC4D]"
                    }`}
                  >
                    {item.number}
                  </span>
                  <Icon
                    className={`w-4 h-4 ${isStepEight ? "text-[#112A1F]" : "text-[#CFE0D5]"}`}
                    aria-hidden="true"
                  />
                </div>
                <h3
                  className={`text-base font-bold ${
                    isStepEight ? "text-[#112A1F]" : "text-[#FAF7F0]"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isStepEight ? "text-[#17221C] font-medium" : "text-[#DCE8E0]"
                  }`}
                >
                  {item.summary}
                </p>
              </motion.button>
            );
          })}
        </div>
      ) : (
        <div
          className="rounded-2xl bg-[#112A1F] border border-[#2D6A4F] p-5 sm:p-8 space-y-6"
          onKeyDown={handleKeyNav}
        >
          {/* Smooth RTL Progress Track */}
          <div className="h-1.5 w-full rounded-full bg-[#1B4332] overflow-hidden" aria-hidden="true">
            <motion.div
              className="h-full bg-[#C8962E] origin-right"
              initial={false}
              animate={{ scaleX: progressFraction }}
              transition={{ duration: 0.25, ease: EASE_SETTLE }}
            />
          </div>

          {/* Interactive Numbered Visual Rail (8 Nodes) */}
          <div
            className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3"
            role="tablist"
            aria-label="خطوات رحلة التبرع"
          >
            {DONATION_JOURNEY_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              const isCurrent = idx === activeStep;
              const isCompleted = idx < activeStep;
              const isStepEight = idx === DONATION_JOURNEY_STEPS.length - 1;
              return (
                <motion.button
                  key={item.number}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setActiveStep(idx)}
                  className={`flex flex-col items-center justify-center gap-1.5 py-3 px-1.5 rounded-xl border min-h-[72px] transition-all duration-150 cursor-pointer ${
                    isCurrent
                      ? "bg-[#C8962E] border-[#C8962E] text-[#112A1F] shadow-xs"
                      : isStepEight
                        ? "bg-[#C8962E]/25 border-[#C8962E] text-[#D8AC4D] hover:bg-[#C8962E]/35"
                        : isCompleted
                          ? "bg-[#23533E] border-[#2D6A4F] text-[#FAF7F0]"
                          : "bg-[#1B4332]/60 border-[#2D6A4F]/70 text-[#CFE0D5] hover:bg-[#23533E]"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold tabular-nums">{item.number}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Active Step Spotlight */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-4 border-t border-[#23533E]">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.2, ease: EASE_SETTLE }}
                className="flex items-start gap-4 sm:gap-5"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#23533E] border border-[#2D6A4F] flex items-center justify-center text-[#D8AC4D] shrink-0">
                  <StepIcon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#D8AC4D]">
                    <span className="font-bold tabular-nums">خطوة {step.number} من 08</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#CFE0D5]">{step.actor}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#CFE0D5]">مرحلة {step.phase}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#FAF7F0]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#DCE8E0] max-w-xl">
                    {step.summary}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Step Controls */}
            <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center">
              <button
                type="button"
                disabled={activeStep === 0}
                onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#2D6A4F] text-xs sm:text-sm font-medium text-[#FAF7F0] hover:bg-[#23533E] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                <span>السابق</span>
              </button>
              <button
                type="button"
                disabled={activeStep === DONATION_JOURNEY_STEPS.length - 1}
                onClick={() =>
                  setActiveStep((prev) =>
                    Math.min(DONATION_JOURNEY_STEPS.length - 1, prev + 1)
                  )
                }
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C8962E] text-[#112A1F] text-xs sm:text-sm font-semibold hover:bg-[#D8AC4D] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <span>التالي</span>
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const READINESS_CRITERIA = [
  {
    id: "working",
    label: "القطعة سليمة وتعمل بكفاءة أو متينة إن كانت أثاثاً",
  },
  {
    id: "clean",
    label: "نظيفة ولائقة للاستخدام المباشر لدى الأسرة المستفيدة",
  },
  {
    id: "clear-photo",
    label: "يمكن تصويرها بوضوح وذكر أبعادها أو حالتها بأمانة",
  },
];

/**
 * 3. Quick Interactive Readiness Check
 * Helps visitors instantly verify if their item fits Ataa's quality standard.
 */
export function ReadinessCheckInfographic() {
  const [checkedIds, setCheckedIds] = useState<string[]>(["working", "clean"]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allReady = checkedIds.length === READINESS_CRITERIA.length;

  return (
    <div className="rounded-xl bg-[#E5EFE8]/60 border border-[#CFE0D5] p-5 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="space-y-0.5">
          <h3 className="text-base font-bold text-[#1B4332]">
            تحقق سريع: هل قطعتك جاهزة للتبرع؟
          </h3>
          <p className="text-xs sm:text-sm text-[#4A5B51]">
            اختر المعايير المتوفرة في القطعة التي تود التبرع بها:
          </p>
        </div>
        <span
          className={`text-xs sm:text-sm font-semibold ${
            allReady ? "text-[#1B4332]" : "text-[#B38222]"
          }`}
        >
          {allReady
            ? "ممتاز — القطعة مناسبة للعرض عبر عطاء"
            : `متحقق ${checkedIds.length} من ${READINESS_CRITERIA.length} معايير`}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {READINESS_CRITERIA.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              role="checkbox"
              aria-checked={isChecked}
              onClick={() => toggleItem(item.id)}
              className={`flex items-start gap-3 text-right p-3.5 rounded-lg border transition-colors min-h-[56px] cursor-pointer ${
                isChecked
                  ? "bg-[#FAF7F0] border-[#1B4332] text-[#17221C]"
                  : "bg-[#FAF7F0]/60 border-[#CFE0D5] text-[#4A5B51] hover:bg-[#FAF7F0]"
              }`}
            >
              <span
                className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                  isChecked
                    ? "bg-[#1B4332] border-[#1B4332] text-[#FAF7F0]"
                    : "bg-white border-[#CFE0D5]"
                }`}
                aria-hidden="true"
              >
                {isChecked && <Check className="w-3.5 h-3.5" />}
              </span>
              <span className="text-xs sm:text-sm font-medium leading-snug">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * 4. Phased Expansion Visual Roadmap Infographic
 */
export function RoadmapInfographic() {
  return (
    <div className="relative">
      {/* Desktop Horizontal Connector Track */}
      <div
        className="hidden md:block absolute top-8 right-12 left-12 h-0.5 bg-[#E7DEC9]"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {EXPANSION_ROADMAP.map((item, idx) => (
          <article
            key={item.phase}
            className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 sm:p-7 flex flex-col justify-between gap-4 hover:border-[#C8962E]/70 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#1B4332] text-[#FAF7F0] text-xs font-bold tabular-nums">
                  0{idx + 1}
                </span>
                <span className="text-xs font-semibold text-[#B38222]">
                  {item.timeframe}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#1B4332]">
                {item.title}
              </h3>
              <p className="text-sm text-[#33433A] leading-relaxed">{item.summary}</p>
            </div>

            {item.note && (
              <p className="pt-3 border-t border-[#E7DEC9] text-xs text-[#4A5B51] flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#B38222] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item.note}</span>
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
