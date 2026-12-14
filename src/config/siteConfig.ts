/**
 * الإعدادات الرئيسية لمبادرة «عطاء»
 * يمكن تحديث رابط تحميل النسخة التجريبية أو بيانات التواصل من هذا الملف مباشرةً.
 */

import heroLivingImg from "../assets/images/hero_ataa_living_1797236211929.jpg";
import handoverCareImg from "../assets/images/ataa_handover_saudi_1797236858300.jpg";
import mobilePreviewImg from "../assets/images/ataa_mobile_preview_1797236212606.jpg";

/**
 * رابط تحميل التطبيق التجريبي:
 * - اتركه فارغاً ("") لعرض حالة «قريباً / بانتظار إتاحة الرابط» بشكل تلقائي.
 * - عند جاهزية الرابط (مثل رابط APK مباشر أو TestFlight أو Google Play Testing)،
 *   ضع الرابط هنا وسيتم تفعيل زر التحميل المباشر فوراً في صفحة التحميل.
 */
export const BETA_APP_DOWNLOAD_URL = "";

/**
 * معلومات النسخة التجريبية المعروضة عند توفر الرابط
 */
export const BETA_APP_META = {
  releaseLabel: "نسخة تجريبية أولية للمبادرة",
  targetPlatforms: "أندرويد (نسخة اختبارية مبكرة) — تمهيداً لإصدار المتاجر الرسمية",
  updateNote:
    "تخضع هذه النسخة للتحديث المستمر بناءً على ملاحظات المتبرعين والجمعيات خلال المرحلة التجريبية.",
};

/**
 * البريد الإلكتروني الرسمي المعتمد للمبادرة
 */
export const CONTACT_EMAIL = "ataainit.app@gmail.com";

/**
 * مسارات الصور المستوردة عبر Vite لضمان توافقها مع المسار الفرعي (/ataa/) عند النشر
 */
export const INITIATIVE_ASSETS = {
  heroLiving: heroLivingImg,
  handoverCare: handoverCareImg,
  mobilePreview: mobilePreviewImg,
};

/**
 * مساعدات المسارات المتوافقة مع BASE_URL (مثل /ataa/ على GitHub Pages)
 */
export const APP_BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, "");

export function getRouteHref(route: "/" | "/download" | "/contact", sectionId?: string): string {
  const pathPart = route === "/" ? "/" : route;
  const fullPath = `${APP_BASE_PATH}${pathPart}`;
  return sectionId ? `${fullPath}#${sectionId}` : fullPath;
}
