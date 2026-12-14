export type DonationCategory =
  | "أثاث غرف المعيشة"
  | "أثاث غرف النوم"
  | "أجهزة كهربائية منزلية"
  | "أدوات ومستلزمات منزلية"
  | "أثاث مكتبي قابل للاستخدام";

export const DONATION_CATEGORY_LIST: DonationCategory[] = [
  "أثاث غرف المعيشة",
  "أثاث غرف النوم",
  "أجهزة كهربائية منزلية",
  "أدوات ومستلزمات منزلية",
  "أثاث مكتبي قابل للاستخدام",
];

export const SAUDI_CITIES = [
  "الرياض",
  "جدة",
  "الدمام",
  "مكة المكرمة",
  "المدينة المنورة",
  "الخبر",
  "أبها",
] as const;

export type OfferStatus =
  | "منشور"
  | "بانتظار المراجعة"
  | "بانتظار القبول"
  | "مجدول للاستلام"
  | "مكتمل ومغلق"
  | "موقوف";

export interface DonationOffer {
  id: string;
  title: string;
  category: DonationCategory;
  city: string;
  district: string;
  conditionSummary: string;
  dimensions: string;
  honestNotes: string;
  photos: string[];
  donorName: string;
  donorPhone: string;
  preferredTime: string;
  status: OfferStatus;
  claimedByCharityId?: string;
  claimedByCharityName?: string;
  pickupSchedule?: string;
  createdAt: string;
}

export type CharityApprovalStatus =
  | "بانتظار مراجعة وتفعيل الإدارة"
  | "مفعّلة ومعتمدة"
  | "مطلوب استكمال / تعليق"
  | "مرفوضة";

export interface CharityOrganization {
  id: string;
  name: string;
  licenseNumber: string;
  city: string;
  address: string;
  managerName: string;
  managerPhone: string;
  managerEmail: string;
  username: string;
  passwordHash: string;
  description: string;
  status: CharityApprovalStatus;
  adminNote?: string;
  createdAt: string;
}

export type NeedPriority = "عالية" | "متوسطة" | "عادية";
export type NeedStatus = "مفتوح" | "مكتمل";

export interface CharityNeed {
  id: string;
  charityId: string;
  charityName: string;
  city: string;
  title: string;
  category: DonationCategory;
  quantity: number;
  fulfilledQuantity: number;
  priority: NeedPriority;
  notes: string;
  status: NeedStatus;
  createdAt: string;
}

export type RequestType = "طلب جمعية لعرض" | "تبرع فرد لاحتياج";
export type RequestStatus =
  | "قيد الانتظار"
  | "مقبول"
  | "معتذر عنه"
  | "مجدول للاستلام"
  | "مكتمل";

export interface DonationRequest {
  id: string;
  type: RequestType;
  offerId?: string;
  needId?: string;
  charityId: string;
  charityName: string;
  donorName: string;
  donorPhone: string;
  city: string;
  district: string;
  itemTitle: string;
  itemDescription: string;
  status: RequestStatus;
  pickupDate?: string;
  pickupWindow?: string;
  charityResponseNote?: string;
  contactRevealed: boolean;
  createdAt: string;
}

export type ReportStatus = "جديد" | "تمت المعالجة" | "مغلق";

export interface ReportItem {
  id: string;
  targetType: "عرض تبرع" | "احتياج جمعية";
  targetId: string;
  targetTitle: string;
  reporterRole: string;
  reason: string;
  details: string;
  status: ReportStatus;
  actionTaken?: string;
  createdAt: string;
}

export interface DonorSession {
  name: string;
  phone: string;
}

export interface AtaaPlatformState {
  offers: DonationOffer[];
  charities: CharityOrganization[];
  needs: CharityNeed[];
  requests: DonationRequest[];
  reports: ReportItem[];
  donorSession: DonorSession | null;
  activeCharityId: string | null;
}
