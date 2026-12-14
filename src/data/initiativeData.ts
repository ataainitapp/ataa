export interface GoalItem {
  index: string;
  title: string;
  shortNote: string;
}

export interface StakeholderItem {
  id: string;
  index: string;
  title: string;
  roleLabel: string;
  summary: string;
  actions: string[];
}

export interface JourneyStep {
  number: string;
  actor: "المتبرع" | "الجمعية الخيرية" | "التنسيق المشترك";
  phase: "العرض" | "التنسيق" | "الإتمام";
  title: string;
  summary: string;
}

export interface CategoryItem {
  index: string;
  id: string;
  title: string;
  examples: string;
  conditionNote: string;
}

export interface TrustPillar {
  index: string;
  title: string;
  shortNote: string;
}

export interface RoadmapPhase {
  phase: string;
  timeframe: string;
  title: string;
  summary: string;
  note?: string;
}

export const INITIATIVE_VISION_MISSION = {
  vision: "إعادة الأثاث والأجهزة الصالحة إلى دورة الحياة الكريمة بشفافية كاملة.",
  mission: "ربط المتبرعين بالجمعيات الخيرية المسجلة عبر منصة وطنية ميسّرة تقلل الهدر.",
};

export const INITIATIVE_GOALS: GoalItem[] = [
  {
    index: "01",
    title: "تعظيم إعادة الاستخدام",
    shortNote: "تقليل الهدر وإطالة عمر الأثاث والأجهزة السليمة.",
  },
  {
    index: "02",
    title: "تيسير التبرع",
    shortNote: "رفع التبرع في دقائق دون عناء البحث عن جهة مستقبِلة.",
  },
  {
    index: "03",
    title: "تعزيز الثقة",
    shortNote: "شفافية واضحة من لحظة العرض حتى توثيق الاستلام.",
  },
  {
    index: "04",
    title: "دعم الجمعيات",
    shortNote: "وصول منظم للتبرعات حسب احتياج الأسر المسجلة.",
  },
];

export const PLATFORM_STAKEHOLDERS: StakeholderItem[] = [
  {
    id: "donors",
    index: "01",
    title: "المتبرعون",
    roleLabel: "الأفراد والأسر",
    summary: "يعرضون القطع السليمة بالصور والحي التقريبي في خطوات سريعة.",
    actions: ["تصوير القطعة ووصف حالتها", "تحديد وقت التواصل المناسب", "متابعة قبول الجمعية وإغلاق الطلب"],
  },
  {
    id: "charities",
    index: "02",
    title: "الجمعيات المسجلة",
    roleLabel: "جهات خيرية معتمدة",
    summary: "تراجع العروض المتاحة وتحجز ما يطابق احتياج الأسر المستفيدة.",
    actions: ["تصفح التبرعات حسب النطاق", "حجز القطعة المناسبة", "تأكيد الاستلام وتوثيق التسليم"],
  },
  {
    id: "logistics",
    index: "03",
    title: "خدمات النقل عند الحاجة",
    roleLabel: "مساندة لوجستية",
    summary: "تدعم نقل القطع الكبيرة والثقيلة بالتنسيق مع الجمعية والمتبرع.",
    actions: ["نقل الأثاث والأجهزة الكبيرة", "جدولة مرنة للاستلام", "حماية القطعة أثناء التوصيل"],
  },
  {
    id: "operations",
    index: "04",
    title: "فريق التشغيل",
    roleLabel: "إشراف وحوكمة",
    summary: "يتحقق من الجمعيات ويراجع جودة العروض ويعالج البلاغات.",
    actions: ["اعتماد الجمعيات الخيرية", "مراجعة وضوح العروض", "معالجة البلاغات والاستفسارات"],
  },
];

export const DONATION_JOURNEY_STEPS: JourneyStep[] = [
  {
    number: "01",
    actor: "المتبرع",
    phase: "العرض",
    title: "فتح التطبيق",
    summary: "تسجيل الدخول واختيار إضافة تبرع عيني جديد.",
  },
  {
    number: "02",
    actor: "المتبرع",
    phase: "العرض",
    title: "تصوير القطعة",
    summary: "إضافة صور حقيقية مع تحديد التصنيف وحالة القطعة.",
  },
  {
    number: "03",
    actor: "المتبرع",
    phase: "العرض",
    title: "الموقع والوقت",
    summary: "تحديد الحي التقريبي وأوقات التواصل مع حفظ الخصوصية.",
  },
  {
    number: "04",
    actor: "التنسيق المشترك",
    phase: "العرض",
    title: "مراجعة ونشر العرض",
    summary: "التحقق من وضوح البيانات وإتاحة العرض للجمعيات القريبة.",
  },
  {
    number: "05",
    actor: "الجمعية الخيرية",
    phase: "التنسيق",
    title: "تصفح وحجز التبرع",
    summary: "تختار الجمعية القطعة المطابقة لاحتياج الأسر وتحجزها.",
  },
  {
    number: "06",
    actor: "التنسيق المشترك",
    phase: "التنسيق",
    title: "تنسيق الاستلام والنقل",
    summary: "تحديد موعد الاستلام والاستعانة بخدمات النقل عند الحاجة.",
  },
  {
    number: "07",
    actor: "الجمعية الخيرية",
    phase: "الإتمام",
    title: "الاستلام وتأكيد الحالة",
    summary: "فحص القطعة عند الاستلام وتوثيق العملية في التطبيق.",
  },
  {
    number: "08",
    actor: "التنسيق المشترك",
    phase: "الإتمام",
    title: "إغلاق الإعلان",
    summary: "إغلاق الطلب تلقائياً وإشعار المتبرع بإتمام التسليم.",
  },
];

export const DONATION_CATEGORIES: CategoryItem[] = [
  {
    index: "01",
    id: "living-room",
    title: "أثاث غرف المعيشة",
    examples: "الكنب، المجالس، طاولات الضيافة، ومكتبات التلفاز",
    conditionNote: "متين ونظيف وجاهز للاستخدام المباشر.",
  },
  {
    index: "02",
    id: "bedroom",
    title: "أثاث غرف النوم",
    examples: "الأسرّة، خزائن الملابس، والتسريحات المتماسكة",
    conditionNote: "سليم الهيكل والأدراج والمفصلات.",
  },
  {
    index: "03",
    id: "appliances",
    title: "أجهزة كهربائية منزلية",
    examples: "الثلاجات، الغسالات، الأفران، والمكيفات",
    conditionNote: "تعمل بكفاءة وأمان كهربائي تام.",
  },
  {
    index: "04",
    id: "home-essentials",
    title: "أدوات ومستلزمات منزلية",
    examples: "الأجهزة الصغيرة، السجاد النظيف، وأدوات المطبخ الأساسية",
    conditionNote: "محفوظة بشكل لائق يصون كرامة المستفيد.",
  },
  {
    index: "05",
    id: "office-furniture",
    title: "أثاث مكتبي قابل للاستخدام",
    examples: "مكاتب الدراسة والعمل، كراسي المكتب، ووحدات الأرفف",
    conditionNote: "صالحة ومهيأة للاستعمال اليومي للطلبة والأسر.",
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    index: "01",
    title: "وضوح",
    shortNote: "صور حقيقية ووصف أمين لحالة القطعة قبل الحجز.",
  },
  {
    index: "02",
    title: "تحقق",
    shortNote: "اعتماد رسمي للجمعيات الخيرية المسجلة فقط.",
  },
  {
    index: "03",
    title: "بلاغات",
    shortNote: "آلية سريعة لرفع البلاغات ومتابعتها فورياً.",
  },
  {
    index: "04",
    title: "خصوصية",
    shortNote: "حماية بيانات المتبرع وعدم إظهار العنوان إلا بعد قبول الطلب.",
  },
  {
    index: "05",
    title: "ثقة وسلامة",
    shortNote: "فحص صلاحية القطع وتوثيق متبادل عند الاستلام.",
  },
];

export const EXPANSION_ROADMAP: RoadmapPhase[] = [
  {
    phase: "المرحلة 01",
    timeframe: "التجربة المحدودة",
    title: "إطلاق تجريبي ودعم مستدام بدون رسوم",
    summary:
      "اختبار الرحلة الفعلية مع عدد محدود من الجمعيات والمتبرعين، دون أي رسوم تجارية في هذه المرحلة.",
  },
  {
    phase: "المرحلة 02",
    timeframe: "التوسع التدريجي",
    title: "توسيع النطاق وشبكة الجمعيات",
    summary: "إضافة أحياء ومدن جديدة وتوسيع شبكة الجمعيات المعتمدة وخيارات النقل.",
  },
  {
    phase: "المرحلة 03",
    timeframe: "بداية عام 2027 (مستهدف)",
    title: "الإطلاق العام على المتاجر",
    summary: "طرح تطبيقات المتاجر الرسمية بعد استكمال اختبارات الجودة والأثر.",
    note: "موعد مستهدف في بداية 2027 وقابل للتعديل وفق نتائج المرحلة التجريبية.",
  },
];

export const CONTACT_CHANNELS = [
  {
    audience: "المتبرعون والأفراد",
    title: "استفسارات التبرع والمنصة",
    description: "الأسئلة حول قبول القطع أو إرسال ملاحظات تجربة تطبيق الويب.",
    suggestedSubject: "استفسار متبرع — مبادرة عطاء",
  },
  {
    audience: "الجمعيات الخيرية",
    title: "طلبات الانضمام والاعتماد",
    description: "للجمعيات المسجلة الراغبة في التفعيل والمشاركة في المرحلة التجريبية.",
    suggestedSubject: "طلب انضمام جمعية خيرية — مبادرة عطاء",
  },
  {
    audience: "الشركاء والداعمون",
    title: "الشراكات وخدمات النقل",
    description: "لمقدمي خدمات النقل والجهات الداعمة للمبادرة.",
    suggestedSubject: "مقترح شراكة وتعاون — مبادرة عطاء",
  },
];
