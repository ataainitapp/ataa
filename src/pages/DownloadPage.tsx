import { useState, type FormEvent } from "react";
import { Check, Clock, Copy, Download, Info, Mail, MessageSquare, Smartphone } from "lucide-react";
import {
  BETA_APP_DOWNLOAD_URL,
  BETA_APP_META,
  CONTACT_EMAIL,
  INITIATIVE_ASSETS,
  getRouteHref,
} from "../config/siteConfig";
import { BETA_INSTALL_STEPS, PILOT_FEEDBACK_TOPICS } from "../data/initiativeData";
import { PageTransition, RevealBlock } from "../components/MotionPrimitives";
import { ResilientImage } from "../components/ResilientImage";
import type { AppRoute } from "../components/Header";

interface DownloadPageProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

export function DownloadPage({ onNavigate }: DownloadPageProps) {
  const hasDownloadLink = BETA_APP_DOWNLOAD_URL.trim().length > 0;

  const [linkCopied, setLinkCopied] = useState(false);
  const [participantType, setParticipantType] = useState("متبرع");
  const [feedbackNote, setFeedbackNote] = useState("");
  const [feedbackError, setFeedbackError] = useState("");
  const [feedbackCopied, setFeedbackCopied] = useState(false);

  const handleCopyDownloadLink = async () => {
    if (!hasDownloadLink) return;
    try {
      await navigator.clipboard.writeText(BETA_APP_DOWNLOAD_URL);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2400);
    } catch {
      setLinkCopied(false);
    }
  };

  const buildFeedbackMailto = () => {
    const subject = encodeURIComponent(`ملاحظات التجربة المحدودة (${participantType}) — مبادرة عطاء`);
    const body = encodeURIComponent(
      `الصفة: ${participantType}\n\nالملاحظات والتجربة:\n${feedbackNote.trim()}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSendFeedback = (e: FormEvent) => {
    e.preventDefault();
    if (!feedbackNote.trim()) {
      setFeedbackError("يرجى كتابة ملاحظتك أو مقترحك قبل الإرسال.");
      return;
    }
    setFeedbackError("");
    window.location.href = buildFeedbackMailto();
  };

  const handleCopyFeedback = async () => {
    if (!feedbackNote.trim()) {
      setFeedbackError("يرجى كتابة ملاحظتك أولاً لنسخها.");
      return;
    }
    setFeedbackError("");
    try {
      const formatted = `الصفة: ${participantType}\nالبريد الرسمي: ${CONTACT_EMAIL}\n\nالملاحظات:\n${feedbackNote.trim()}`;
      await navigator.clipboard.writeText(formatted);
      setFeedbackCopied(true);
      setTimeout(() => setFeedbackCopied(false), 2600);
    } catch {
      setFeedbackCopied(false);
    }
  };

  return (
    <PageTransition>
      {/* Hero / Download Status Block */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Details & Action Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6 sm:space-y-8">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#4A5B51] font-medium">
                <span className="text-[#1B4332] font-semibold">تطبيق أندرويد التجريبي</span>
                <span aria-hidden="true">·</span>
                <span>{BETA_APP_META.releaseLabel}</span>
              </div>

              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B4332] leading-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                تحميل تطبيق «عطاء» التجريبي لأندرويد
              </h1>

              <p className="text-base sm:text-lg text-[#33433A] leading-relaxed max-w-2xl">
                نسخة اختبارية مبكرة مخصصة للمتبرعين والجمعيات الخيرية المشاركة خلال المرحلة التجريبية، تمهيداً للإطلاق الرسمي المستهدف على المتاجر في بداية عام 2027.
              </p>

              {/* Dynamic Download State Box */}
              <div className="rounded-2xl bg-[#E5EFE8] border border-[#CFE0D5] p-6 sm:p-7 space-y-5">
                {hasDownloadLink ? (
                  <>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#1B4332] text-[#D8AC4D] flex items-center justify-center shrink-0">
                          <Smartphone className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="space-y-1">
                          <h2 className="text-lg sm:text-xl font-bold text-[#1B4332]">
                            النسخة التجريبية جاهزة للتحميل
                          </h2>
                          <p className="text-sm text-[#33433A]">
                            {BETA_APP_META.targetPlatforms}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                        <a
                          href={BETA_APP_DOWNLOAD_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-sm sm:text-base font-semibold hover:bg-[#23533E] transition-colors whitespace-nowrap shrink-0"
                        >
                          <Download className="w-5 h-5" aria-hidden="true" />
                          <span>تحميل النسخة التجريبية (Android)</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyDownloadLink}
                          className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#1B4332]/25 bg-[#FAF7F0] text-[#1B4332] text-sm font-medium hover:bg-[#F3EDE0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {linkCopied ? (
                            <>
                              <Check className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
                              <span>تم نسخ الرابط</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" aria-hidden="true" />
                              <span>نسخ رابط التحميل</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#CFE0D5] space-y-1.5 text-xs sm:text-sm text-[#33433A]">
                      <p>{BETA_APP_META.artifactNote}</p>
                      <p className="text-[#4A5B51]">{BETA_APP_META.updateNote}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-2 text-sm font-bold text-[#1B4332]">
                          <Clock className="w-4 h-4 text-[#B38222] shrink-0" aria-hidden="true" />
                          <span>قريباً / بانتظار إتاحة رابط التحميل</span>
                        </div>
                        <p className="text-sm text-[#33433A] leading-relaxed">
                          يجري حالياً استكمال تجهيز النسخة التجريبية الأولى. سيتم تفعيل زر التحميل المباشر في هذه الصفحة فور إتاحة الرابط للمشاركين.
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#CFE0D5] text-[#4A5B51] text-sm font-medium cursor-not-allowed whitespace-nowrap shrink-0"
                      >
                        <Clock className="w-4 h-4" aria-hidden="true" />
                        <span>قريباً — بانتظار الرابط</span>
                      </button>
                    </div>

                    <div className="pt-4 border-t border-[#CFE0D5] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#33433A]">
                      <span>ترغب في تلقي إشعار عند إتاحة النسخة التجريبية أو الانضمام للتجربة؟</span>
                      <a
                        href={getRouteHref("/contact")}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate("/contact");
                        }}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#1B4332] hover:text-[#B38222] underline underline-offset-4 transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>تواصل معنا</span>
                      </a>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Experimental Disclaimer */}
            <div className="flex items-start gap-3 rounded-xl bg-[#F3EDE0] border border-[#E7DEC9] p-4 sm:p-5 text-xs sm:text-sm text-[#33433A]">
              <Info className="w-5 h-5 text-[#B38222] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                تنويه: هذه نسخة اختبارية أولية لأجهزة أندرويد مخصصة للتجربة المحدودة، وقد تطرأ عليها تحسينات وتعديلات مستمرة في الواجهات والخصائص قبل الإطلاق العام.
              </p>
            </div>
          </div>

          {/* Preview Image Column — Google Pixel Android */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[400px] rounded-2xl overflow-hidden border border-[#E7DEC9] bg-[#F3EDE0]">
              <ResilientImage
                src={INITIATIVE_ASSETS.mobilePreview}
                alt="هاتف جوجل بكسل أندرويد باللون الأخضر الصنوبري موضوع على طاولة حجرية بجانب فنجان قهوة وغصن زيتون"
                fallbackTitle="تطبيق مبادرة عطاء التجريبي لأندرويد"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Simplified Android Installation Steps */}
      <section className="bg-[#F3EDE0] border-y border-[#E7DEC9] py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealBlock>
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#B38222]">دليل سريع لأندرويد</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332]">
                خطوات التثبيت والتجربة في ثلاث خطوات
              </h2>
              <p className="text-sm sm:text-base text-[#4A5B51]">
                لتشغيل النسخة التجريبية على هاتفك الأندرويد، اتبع الخطوات المبسطة التالية:
              </p>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.06}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BETA_INSTALL_STEPS.map((item) => (
                <article
                  key={item.step}
                  className="rounded-xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 space-y-3"
                >
                  <span className="block text-sm font-bold text-[#B38222] tabular-nums">
                    {item.step}.
                  </span>
                  <h3 className="text-lg font-bold text-[#1B4332]">{item.title}</h3>
                  <p className="text-sm text-[#4A5B51] leading-relaxed">{item.detail}</p>
                </article>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Pilot Feedback & Observations Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 space-y-10 sm:space-y-12">
        <RevealBlock>
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold text-[#B38222]">التجربة المحدودة</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332]">
              ملاحظات وتجربة المستخدمين والجمعيات
            </h2>
            <p className="text-sm sm:text-base text-[#4A5B51]">
              مشاركتكم لملاحظات الاستخدام تساعدنا في تحسين التطبيق قبل الإطلاق العام.
            </p>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.06}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Focus Areas */}
            <div className="lg:col-span-6 space-y-4">
              {PILOT_FEEDBACK_TOPICS.map((topic) => (
                <article
                  key={topic.title}
                  className="rounded-xl bg-[#E5EFE8]/65 border border-[#CFE0D5] p-6 space-y-2"
                >
                  <p className="text-xs font-semibold text-[#B38222]">{topic.audience}</p>
                  <h3 className="text-lg font-bold text-[#1B4332]">{topic.title}</h3>
                  <p className="text-sm text-[#33433A] leading-relaxed">
                    {topic.description}
                  </p>
                </article>
              ))}
            </div>

            {/* Interactive Pilot Note Submission */}
            <div className="lg:col-span-6 rounded-xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4332]">
                  <MessageSquare className="w-4 h-4 text-[#B38222]" aria-hidden="true" />
                  <span>أرسل ملاحظة من التجربة</span>
                </div>
                <p className="text-sm text-[#4A5B51]">
                  تُرسل الملاحظات مباشرة إلى البريد الرسمي:{" "}
                  <span className="font-medium text-[#1B4332]" dir="ltr">
                    {CONTACT_EMAIL}
                  </span>
                </p>
              </div>

              <form onSubmit={handleSendFeedback} className="space-y-4" noValidate>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[#17221C]">
                    صفة المشارك
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["متبرع", "جمعية خيرية", "مهتم بالمبادرة"].map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setParticipantType(role)}
                        className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          participantType === role
                            ? "bg-[#1B4332] text-[#FAF7F0] border-[#1B4332]"
                            : "bg-[#FAF7F0] text-[#33433A] border-[#E7DEC9] hover:bg-[#F3EDE0]"
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="pilot-feedback-note"
                    className="block text-sm font-medium text-[#17221C]"
                  >
                    ملاحظاتك أو مقترحاتك
                  </label>
                  <textarea
                    id="pilot-feedback-note"
                    rows={4}
                    value={feedbackNote}
                    onChange={(e) => {
                      setFeedbackNote(e.target.value);
                      if (feedbackError) setFeedbackError("");
                    }}
                    placeholder="اكتب هنا انطباعك حول سهولة الاستخدام، وضوح الخطوات، أو أي مقترح تحسين..."
                    className="w-full rounded-lg border border-[#E7DEC9] bg-white px-4 py-3 text-sm text-[#17221C] placeholder:text-[#64756B] focus:border-[#1B4332] focus:outline-none"
                  />
                  {feedbackError && (
                    <p className="text-xs font-medium text-[#9A3412]" role="alert">
                      {feedbackError}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-sm font-medium hover:bg-[#23533E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>إرسال عبر البريد الإلكتروني</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyFeedback}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#E7DEC9] bg-[#F3EDE0]/70 text-[#1B4332] text-sm font-medium hover:bg-[#F3EDE0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {feedbackCopied ? (
                      <>
                        <Check className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
                        <span>تم نسخ الملاحظة</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>نسخ النص</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </RevealBlock>
      </section>
    </PageTransition>
  );
}
