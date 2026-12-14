import { useState } from "react";
import {
  BadgeCheck,
  BedDouble,
  Briefcase,
  Eye,
  Flag,
  Lamp,
  LayoutGrid,
  Lock,
  Mail,
  PlusCircle,
  Refrigerator,
  ShieldCheck,
  Sofa,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  DONATION_CATEGORIES,
  INITIATIVE_GOALS,
  INITIATIVE_VISION_MISSION,
  TRUST_PILLARS,
} from "../data/initiativeData";
import { CONTACT_EMAIL, INITIATIVE_ASSETS } from "../config/siteConfig";
import { RevealBlock } from "../components/MotionPrimitives";
import { ResilientImage } from "../components/ResilientImage";
import {
  EcosystemInfographic,
  JourneyStepperInfographic,
  ReadinessCheckInfographic,
  RoadmapInfographic,
} from "../components/InitiativeInfographics";
import type { AppRoute } from "../components/Header";
import type { WebAppTab } from "./WebAppPage";

interface HomePageProps {
  onNavigate: (route: AppRoute, sectionId?: string, webAppTab?: WebAppTab) => void;
}

const CATEGORY_ICONS = [Sofa, BedDouble, Refrigerator, Lamp, Briefcase];
const TRUST_ICONS = [Eye, BadgeCheck, Flag, Lock, ShieldCheck];
const EASE_SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedCategoryIdx, setSelectedCategoryIdx] = useState(0);
  const activeCategory = DONATION_CATEGORIES[selectedCategoryIdx];

  return (
    <div>
      {/* 1. Hero Section — Direct & Visual */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1 space-y-6 sm:space-y-8">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#4A5B51] font-medium">
                <span className="text-[#1B4332] font-semibold">مبادرة وطنية رقمية مقترحة</span>
                <span aria-hidden="true">·</span>
                <span>تصور أولي قيد التطوير والتجربة</span>
              </div>

              <h1
                className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold text-[#1B4332] leading-[1.24] tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                مبادرة «عطاء»
                <span className="block text-[#B38222] mt-2 text-xl sm:text-3xl lg:text-[2.1rem] font-semibold">
                  تبرع يصل إلى من يحتاجه
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#33433A] leading-relaxed max-w-xl">
                منصة رقمية تربط المتبرعين بالأثاث والأجهزة المنزلية المستعملة بالجمعيات الخيرية المسجلة؛ لتقليل الهدر، وتيسير التبرع، وضمان وصوله بشفافية.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigate("/app", undefined, "gallery")}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1B4332] text-[#FAF7F0] text-sm sm:text-base font-semibold hover:bg-[#23533E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                >
                  <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                  <span>فتح تطبيق الويب</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigate("/app", undefined, "donor")}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#CFE0D5] bg-[#E5EFE8]/85 text-[#1B4332] text-sm sm:text-base font-semibold hover:bg-[#E5EFE8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4 text-[#B38222]" aria-hidden="true" />
                  <span>تبرع بقطعة الآن</span>
                </motion.button>
              </div>
            </div>

            {/* Compact Snapshot Strip (No clutter, instant grasp) */}
            <div className="pt-5 border-t border-[#E7DEC9] grid grid-cols-3 gap-4 text-center sm:text-right">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#1B4332] tabular-nums">4</p>
                <p className="text-xs sm:text-sm text-[#4A5B51]">أطراف متكاملة</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#1B4332] tabular-nums">8</p>
                <p className="text-xs sm:text-sm text-[#4A5B51]">خطوات للتبرع</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#1B4332] tabular-nums">5</p>
                <p className="text-xs sm:text-sm text-[#4A5B51]">تصنيفات منزلية</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[440px] rounded-2xl overflow-hidden border border-[#E7DEC9] bg-[#F3EDE0]">
              <ResilientImage
                src={INITIATIVE_ASSETS.heroLiving}
                alt="غرفة معيشة دافئة ومرتبة بأثاث خشبي نظيف يعكس قيمة الحفاظ على النعم وإعادة استخدامها"
                fallbackTitle="مبادرة عطاء — إعادة استخدام الأثاث والأجهزة المنزلية"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Vision, Mission & 4 Goals — Crisp Visual Summary */}
      <section
        id="about"
        className="scroll-mt-20 bg-[#E5EFE8] border-y border-[#CFE0D5] py-14 sm:py-16 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealBlock>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-4 space-y-2">
                <p className="text-xs font-semibold text-[#B38222]">الهوية والتوجه</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332]">
                  لماذا مبادرة «عطاء»؟
                </h2>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-xl bg-[#FAF7F0] border border-[#CFE0D5] p-5 space-y-1.5">
                  <p className="text-xs font-semibold text-[#B38222]">الرؤية</p>
                  <p className="text-sm sm:text-base font-medium text-[#1B4332] leading-relaxed">
                    {INITIATIVE_VISION_MISSION.vision}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FAF7F0] border border-[#CFE0D5] p-5 space-y-1.5">
                  <p className="text-xs font-semibold text-[#B38222]">الرسالة</p>
                  <p className="text-sm sm:text-base font-medium text-[#1B4332] leading-relaxed">
                    {INITIATIVE_VISION_MISSION.mission}
                  </p>
                </div>
              </div>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.06}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {INITIATIVE_GOALS.map((goal) => (
                <article
                  key={goal.index}
                  className="rounded-xl bg-[#FAF7F0] border border-[#CFE0D5] p-5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-[#1B4332]">
                      {goal.title}
                    </h3>
                    <span className="text-xs font-bold text-[#B38222] tabular-nums">
                      {goal.index}
                    </span>
                  </div>
                  <p className="text-sm text-[#4A5B51] leading-relaxed">
                    {goal.shortNote}
                  </p>
                </article>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 3. Four Platform Stakeholders — Interactive Infographic + Saudi Visual */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 space-y-8 sm:space-y-10">
        <RevealBlock>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <p className="text-xs font-semibold text-[#B38222]">كيف تتكامل الأدوار؟</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1B4332]">
                أطراف المنصة الأربعة
              </h2>
              <p className="text-sm sm:text-base text-[#4A5B51] max-w-xl">
                اختر أي طرف في المخطط التفاعلي للاطلاع على دوره المختصر داخل منظومة «عطاء».
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E7DEC9] aspect-[4/3] bg-[#F3EDE0]">
                <ResilientImage
                  src={INITIATIVE_ASSETS.handoverCare}
                  alt="رجل سعودي يرتدي الثوب السعودي والشماغ يرتب صناديق تبرعات عطاء للأثاث والأجهزة المنزلية داخل المنزل"
                  fallbackTitle="تنظيم وتجهيز التبرعات العينية"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.06}>
          <EcosystemInfographic />
        </RevealBlock>
      </section>

      {/* 4. Interactive 8-Step Donation Journey Infographic */}
      <section
        id="journey"
        className="scroll-mt-20 bg-[#1B4332] text-[#FAF7F0] py-14 sm:py-16 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <RevealBlock>
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-semibold text-[#D8AC4D]">رحلة التبرع باختصار</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FAF7F0]">
                8 خطوات من التصوير إلى الإغلاق
              </h2>
              <p className="text-sm sm:text-base text-[#DCE8E0]">
                تصفح الخطوات تفاعلياً أو اعرض المسار الكامل بنقرة واحدة.
              </p>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.06}>
            <JourneyStepperInfographic />
          </RevealBlock>
        </div>
      </section>

      {/* 5. Interactive Categories Matrix & Trust Strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 space-y-12 sm:space-y-14">
        {/* Five Categories Interactive Selector */}
        <RevealBlock>
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#B38222]">نطاق القبول</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332]">
                  التصنيفات الخمسة للتبرعات
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#4A5B51]">
                اضغط على أي تصنيف لمعرفة الأمثلة وشرط القبول
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4" role="tablist" aria-label="تصنيفات التبرعات الخمسة">
              {DONATION_CATEGORIES.map((category, idx) => {
                const Icon = CATEGORY_ICONS[idx];
                const isSelected = idx === selectedCategoryIdx;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategoryIdx(idx)}
                    className={`flex flex-col items-start gap-3 p-4 sm:p-5 rounded-xl border text-right transition-all duration-150 cursor-pointer ${
                      idx === 4 ? "col-span-2 sm:col-span-1" : ""
                    } ${
                      isSelected
                        ? "bg-[#1B4332] border-[#1B4332] text-[#FAF7F0]"
                        : "bg-[#E5EFE8]/65 border-[#CFE0D5] text-[#1B4332] hover:bg-[#E5EFE8]"
                    }`}
                  >
                    <div className="w-full flex items-center justify-between gap-2">
                      <Icon
                        className={`w-5 h-5 ${
                          isSelected ? "text-[#D8AC4D]" : "text-[#1B4332]"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          isSelected ? "text-[#D8AC4D]" : "text-[#64756B]"
                        }`}
                      >
                        {category.index}
                      </span>
                    </div>
                    <span className="text-sm sm:text-base font-bold">{category.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Category Quick Detail Bar */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE_SETTLE }}
                className="rounded-xl bg-[#F3EDE0] border border-[#E7DEC9] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#B38222]">
                    أمثلة {activeCategory.title}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#17221C]">
                    {activeCategory.examples}
                  </p>
                </div>
                <div className="md:border-r md:border-[#E7DEC9] md:pr-6 space-y-1 shrink-0">
                  <p className="text-xs font-semibold text-[#1B4332]">معيار القبول</p>
                  <p className="text-sm text-[#4A5B51]">{activeCategory.conditionNote}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick Interactive Readiness Checklist */}
            <ReadinessCheckInfographic />
          </div>
        </RevealBlock>

        {/* Five Pillars of Trust — Visual Strip */}
        <RevealBlock delay={0.08}>
          <div className="space-y-6 pt-4 border-t border-[#E7DEC9]">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#B38222]">الحوكمة والأمان</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332]">
                ركائز الثقة والسلامة
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {TRUST_PILLARS.map((pillar, idx) => {
                const Icon = TRUST_ICONS[idx];
                return (
                  <article
                    key={pillar.index}
                    className={`rounded-xl bg-[#FAF7F0] border border-[#E7DEC9] p-5 space-y-2.5 ${
                      idx === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-9 h-9 rounded-lg bg-[#E5EFE8] flex items-center justify-center text-[#1B4332]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#B38222] tabular-nums">
                        {pillar.index}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#1B4332]">{pillar.title}</h3>
                    <p className="text-xs sm:text-sm text-[#4A5B51] leading-relaxed">
                      {pillar.shortNote}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* 6. Phased Rollout Infographic & Initial Concept Notice */}
      <section className="bg-[#F3EDE0] border-y border-[#E7DEC9] py-14 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealBlock>
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#B38222]">مسار التشغيل والتوسع التدريجي</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332]">
                من التجربة المحدودة إلى الإطلاق العام
              </h2>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.06}>
            <RoadmapInfographic />
          </RevealBlock>

          <RevealBlock delay={0.1}>
            <div className="rounded-xl bg-[#FAF7F0] border border-[#E7DEC9] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#33433A] leading-relaxed">
                <strong className="text-[#1B4332]">تنويه:</strong> يمثل هذا العرض تصوراً أولياً ومقترحاً لمبادرة «عطاء» قيد التجربة المحدودة، وموعد الإطلاق على Google Play وApp Store في بداية 2027 موعد مستهدف وقابل للتعديل.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigate("/app", undefined, "gallery")}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                  <span>تطبيق الويب</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigate("/contact")}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#1B4332] text-[#1B4332] text-sm font-medium hover:bg-[#E5EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>اتصل بنا</span>
                </motion.button>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 7. Direct Contact Bridge */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <RevealBlock>
          <div className="rounded-2xl bg-[#112A1F] text-[#FAF7F0] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold text-[#D8AC4D]">اتصل بنا</p>
              <h2 className="text-xl sm:text-2xl font-bold">
                للاستفسار أو المشاركة في التجربة المحدودة
              </h2>
              <p className="text-sm text-[#DCE8E0]">
                تواصل مباشرة مع فريق المبادرة من المتبرعين والجمعيات الخيرية والشركاء.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C8962E] text-[#112A1F] text-sm font-semibold hover:bg-[#D8AC4D] transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span dir="ltr">{CONTACT_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate("/contact")}
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#2D6A4F] text-[#FAF7F0] text-sm font-medium hover:bg-[#1B4332] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>نموذج المراسلة</span>
              </button>
            </div>
          </div>
        </RevealBlock>
      </section>
    </div>
  );
}
