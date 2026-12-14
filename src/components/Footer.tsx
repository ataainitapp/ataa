import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { CONTACT_EMAIL, getRouteHref } from "../config/siteConfig";
import type { AppRoute } from "./Header";

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="bg-[#112A1F] text-[#FAF7F0] border-t border-[#1B4332] pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#23533E]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="space-y-1">
              <p
                className="text-2xl font-bold text-[#FAF7F0]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                عطاء
              </p>
              <p className="text-sm text-[#D8AC4D] font-medium">
                تبرع يصل إلى من يحتاجه
              </p>
            </div>
            <p className="text-sm text-[#DCE8E0] leading-relaxed max-w-md">
              مبادرة وطنية رقمية مقترحة لربط المتبرعين بالأثاث والأجهزة المنزلية المستعملة بالجمعيات الخيرية المسجلة، لتقليل الهدر وتيسير العمل الخيري المنظم.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#D8AC4D]">أقسام الموقع</h3>
            <ul className="space-y-2.5 text-sm text-[#DCE8E0]">
              <li>
                <a
                  href={getRouteHref("/")}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/");
                  }}
                  className="hover:text-[#FAF7F0] transition-colors"
                >
                  الصفحة الرئيسية
                </a>
              </li>
              <li>
                <a
                  href={getRouteHref("/", "about")}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/", "about");
                  }}
                  className="hover:text-[#FAF7F0] transition-colors"
                >
                  الرؤية والأهداف
                </a>
              </li>
              <li>
                <a
                  href={getRouteHref("/", "journey")}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/", "journey");
                  }}
                  className="hover:text-[#FAF7F0] transition-colors"
                >
                  رحلة التبرع
                </a>
              </li>
              <li>
                <a
                  href={getRouteHref("/app")}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/app");
                  }}
                  className="hover:text-[#FAF7F0] transition-colors"
                >
                  تطبيق الويب التفاعلي
                </a>
              </li>
              <li>
                <a
                  href={getRouteHref("/contact")}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/contact");
                  }}
                  className="hover:text-[#FAF7F0] transition-colors"
                >
                  اتصل بنا
                </a>
              </li>
            </ul>
          </div>

          {/* Official Contact */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#D8AC4D]">التواصل الرسمي</h3>
            <p className="text-sm text-[#DCE8E0]">
              للاستفسارات، طلبات انضمام الجمعيات، أو ملاحظات التجربة المحدودة:
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 pt-1">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 rounded-lg bg-[#1B4332] hover:bg-[#23533E] text-sm text-[#FAF7F0] transition-colors"
                dir="ltr"
              >
                <Mail className="w-4 h-4 text-[#D8AC4D] shrink-0" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#2D6A4F] text-xs font-medium text-[#DCE8E0] hover:bg-[#1B4332] hover:text-[#FAF7F0] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#D8AC4D]" aria-hidden="true" />
                    <span>تم النسخ</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>نسخ البريد</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Legal & Initiative Disclaimer */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#CFE0D5]">
          <p>
            تنويه: محتوى هذا الموقع يمثل تصوراً أولياً ومقترحاً لمبادرة «عطاء» قيد التطوير والتجربة المحدودة.
          </p>
          <p className="whitespace-nowrap shrink-0">
            مبادرة عطاء · جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
}
