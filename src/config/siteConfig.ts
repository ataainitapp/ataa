/**
 * الإعدادات الرئيسية لمبادرة «عطاء»
 * يمكن تحديث بيانات التواصل أو مسارات الأصول من هذا الملف مباشرةً.
 */

import heroLivingImg from "../assets/images/hero_ataa_living_1797236211929.jpg";
import handoverCareImg from "../assets/images/ataa_handover_saudi_1797236858300.jpg";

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
};

/**
 * مساعدات المسارات المتوافقة مع BASE_URL (مثل /ataa/ على GitHub Pages)
 */
export const APP_BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, "");

export function getRouteHref(
  route: "/" | "/app" | "/contact",
  sectionId?: string
): string {
  const pathPart = route === "/" ? "/" : route;
  const fullPath = `${APP_BASE_PATH}${pathPart}`;
  return sectionId ? `${fullPath}#${sectionId}` : fullPath;
}
