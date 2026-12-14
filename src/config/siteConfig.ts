/**
 * الإعدادات الرئيسية لمبادرة «عطاء»
 * يمكن تحديث رابط تحميل النسخة التجريبية أو بيانات التواصل من هذا الملف مباشرةً.
 */

import heroLivingImg from "../assets/images/hero_ataa_living_1797236211929.jpg";
import handoverCareImg from "../assets/images/ataa_handover_saudi_1797236858300.jpg";
import mobilePreviewImg from "../assets/images/ataa_android_pixel11_1797240052236.jpg";

/**
 * رابط تحميل التطبيق التجريبي:
 * - اتركه فارغاً ("") لعرض حالة «قريباً / بانتظار إتاحة الرابط» بشكل تلقائي.
 * - عند وضع الرابط المباشر يتم تفعيل زر التحميل فوراً في صفحة التحميل.
 */
export const BETA_APP_DOWNLOAD_URL =
  "https://drive.google.com/file/d/1Qcroy5xcT9mYAP3GH9Hh9A1x93DGp4It/view?usp=drive_link";

/**
 * معلومات النسخة التجريبية المعروضة عند توفر الرابط
 */
export const BETA_APP_META = {
  releaseLabel: "نسخة أندرويد التجريبية الأولى",
  targetPlatforms: "أجهزة أندرويد (حزمة APK تجريبية)",
  artifactNote:
    "الرابط مباشر عبر Google Drive ولا يتطلب أي حساب مسبق؛ اختر تنزيل الملف ثم افتح حزمة APK للتثبيت على جهازك.",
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
