import { useEffect, useState, type FormEvent } from "react";
import {
  Building2,
  CheckCircle2,
  Eye,
  Flag,
  Lock,
  Package,
  Phone,
  Search,
  Send,
  ShieldAlert,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  DONATION_CATEGORY_LIST,
  SAUDI_CITIES,
  type CharityNeed,
  type CharityOrganization,
  type DonationCategory,
  type DonationOffer,
  type DonationRequest,
  type DonorSession,
} from "../../types/ataa";
import { EASE_SETTLE } from "../MotionPrimitives";
import { ResilientImage } from "../ResilientImage";

interface PublicGalleryViewProps {
  offers: DonationOffer[];
  needs: CharityNeed[];
  requests: DonationRequest[];
  charities: CharityOrganization[];
  activeCharity: CharityOrganization | null;
  donorSession: DonorSession | null;
  onClaimOffer: (offerId: string, charity: CharityOrganization, note: string) => void;
  onPledgeNeed: (payload: {
    need: CharityNeed;
    donorName: string;
    donorPhone: string;
    district: string;
    itemDescription: string;
  }) => void;
  onSubmitReport: (payload: {
    targetType: "عرض تبرع" | "احتياج جمعية";
    targetId: string;
    targetTitle: string;
    reporterRole: string;
    reason: string;
    details: string;
  }) => void;
  onSwitchToRole: (tab: "donor" | "charity") => void;
}

type GalleryTab = "offers" | "needs";

export function PublicGalleryView({
  offers,
  needs,
  requests,
  charities,
  activeCharity,
  donorSession,
  onClaimOffer,
  onPledgeNeed,
  onSubmitReport,
  onSwitchToRole,
}: PublicGalleryViewProps) {
  const [activeTab, setActiveTab] = useState<GalleryTab>("offers");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<DonationCategory | "الكل">("الكل");
  const [cityFilter, setCityFilter] = useState<string>("الكل");
  const [statusFilter, setStatusFilter] = useState<"الكل" | "متاح" | "مرتبط">("الكل");

  // Bottom-Sheet & Modals state
  const [detailOffer, setDetailOffer] = useState<DonationOffer | null>(null);
  const [detailNeed, setDetailNeed] = useState<CharityNeed | null>(null);

  const [claimModalOffer, setClaimModalOffer] = useState<DonationOffer | null>(null);
  const [claimNote, setClaimNote] = useState("");

  const [pledgeModalNeed, setPledgeModalNeed] = useState<CharityNeed | null>(null);
  const [pledgeName, setPledgeName] = useState(donorSession?.name || "");
  const [pledgePhone, setPledgePhone] = useState(donorSession?.phone || "");
  const [pledgeDistrict, setPledgeDistrict] = useState("");
  const [pledgeDesc, setPledgeDesc] = useState("");
  const [pledgeError, setPledgeError] = useState("");

  const [reportTarget, setReportTarget] = useState<{
    type: "عرض تبرع" | "احتياج جمعية";
    id: string;
    title: string;
  } | null>(null);
  const [reportReason, setReportReason] = useState("بيانات غير واضحة");
  const [reportDetails, setReportDetails] = useState("");

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const hasOpenModal = Boolean(
      detailOffer || detailNeed || claimModalOffer || pledgeModalNeed || reportTarget
    );
    if (!hasOpenModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDetailOffer(null);
        setDetailNeed(null);
        setClaimModalOffer(null);
        setPledgeModalNeed(null);
        setReportTarget(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailOffer, detailNeed, claimModalOffer, pledgeModalNeed, reportTarget]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const isActivatedCharitySession = activeCharity?.status === "مفعّلة ومعتمدة";

  // Filter offers (exclude paused offers from public gallery)
  const visibleOffers = offers
    .filter((o) => o.status !== "موقوف")
    .filter((o) => {
      if (categoryFilter !== "الكل" && o.category !== categoryFilter) return false;
      if (cityFilter !== "الكل" && o.city !== cityFilter) return false;
      if (statusFilter === "متاح" && o.status !== "منشور") return false;
      if (statusFilter === "مرتبط" && o.status === "منشور") return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim();
        return (
          o.title.includes(q) ||
          o.conditionSummary.includes(q) ||
          o.district.includes(q) ||
          o.city.includes(q)
        );
      }
      return true;
    });

  // Filter needs
  const visibleNeeds = needs.filter((n) => {
    if (categoryFilter !== "الكل" && n.category !== categoryFilter) return false;
    if (cityFilter !== "الكل" && n.city !== cityFilter) return false;
    if (statusFilter === "متاح" && n.status !== "مفتوح") return false;
    if (statusFilter === "مرتبط" && n.status === "مفتوح") return false;
    if (searchQuery.trim()) {
      const q = searchQuery.trim();
      return (
        n.title.includes(q) ||
        n.charityName.includes(q) ||
        n.notes.includes(q) ||
        n.city.includes(q)
      );
    }
    return true;
  });

  const handleOpenClaim = (offer: DonationOffer) => {
    setClaimNote("");
    setClaimModalOffer(offer);
  };

  const handleSubmitClaim = (e: FormEvent) => {
    e.preventDefault();
    if (!claimModalOffer || !activeCharity || activeCharity.status !== "مفعّلة ومعتمدة") {
      return;
    }
    onClaimOffer(claimModalOffer.id, activeCharity, claimNote.trim());
    setClaimModalOffer(null);
    showToast(
      `تم إرسال طلب حجز العرض باسم «${activeCharity.name}» وكشف بيانات التواصل للجمعية.`
    );
  };

  const handleOpenPledge = (need: CharityNeed) => {
    setPledgeName(donorSession?.name || "");
    setPledgePhone(donorSession?.phone || "");
    setPledgeDistrict("");
    setPledgeDesc("");
    setPledgeError("");
    setPledgeModalNeed(need);
  };

  const handleSubmitPledge = (e: FormEvent) => {
    e.preventDefault();
    if (!pledgeModalNeed) return;
    if (!pledgeName.trim() || !pledgePhone.trim() || !pledgeDesc.trim()) {
      setPledgeError("يرجى تعبئة الاسم ورقم الجوال ووصف القطعة المتبرع بها.");
      return;
    }
    onPledgeNeed({
      need: pledgeModalNeed,
      donorName: pledgeName.trim(),
      donorPhone: pledgePhone.trim(),
      district: pledgeDistrict.trim() || "غير محدد",
      itemDescription: pledgeDesc.trim(),
    });
    setPledgeModalNeed(null);
    showToast("تم إرسال تعهد التبرع إلى الجمعية بنجاح، وستظهر بيانات التواصل بعد قبول الجمعية.");
  };

  const handleSubmitReport = (e: FormEvent) => {
    e.preventDefault();
    if (!reportTarget) return;
    onSubmitReport({
      targetType: reportTarget.type,
      targetId: reportTarget.id,
      targetTitle: reportTarget.title,
      reporterRole: donorSession ? "متبرع مسجل" : activeCharity ? activeCharity.name : "زائر للمعرض",
      reason: reportReason,
      details: reportDetails.trim() || "بلاغ للمراجعة من المعرض العام",
    });
    setReportTarget(null);
    setReportDetails("");
    showToast("تم رفع البلاغ إلى فريق إشراف عطاء للمراجعة.");
  };

  return (
    <div className="space-y-6">
      {/* Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl bg-[#1B4332] text-[#FAF7F0] px-5 py-3.5 text-sm flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#D8AC4D] shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-[#CFE0D5] hover:text-white cursor-pointer"
            aria-label="إغلاق الإشعار"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Gallery Header + Mode Switch */}
      <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-[#1B4332]">
              المعرض العام للتبرعات والاحتياجات
            </h2>
            <p className="text-xs sm:text-sm text-[#4A5B51]">
              تصفح عروض المتبرعين أو احتياجات الجمعيات المعتمدة، مع حماية خصوصية بيانات التواصل حتى قبول الطلب.
            </p>
          </div>

          <div
            className="inline-flex p-1 rounded-lg bg-[#F3EDE0] border border-[#E7DEC9] self-start"
            role="tablist"
            aria-label="أقسام المعرض العام"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "offers"}
              onClick={() => setActiveTab("offers")}
              className={`min-h-[40px] px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === "offers"
                  ? "bg-[#1B4332] text-[#FAF7F0]"
                  : "text-[#33433A] hover:text-[#1B4332]"
              }`}
            >
              عروض التبرع المعروضة ({visibleOffers.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "needs"}
              onClick={() => setActiveTab("needs")}
              className={`min-h-[40px] px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === "needs"
                  ? "bg-[#1B4332] text-[#FAF7F0]"
                  : "text-[#33433A] hover:text-[#1B4332]"
              }`}
            >
              احتياجات الجمعيات ({visibleNeeds.length})
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#E7DEC9]">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#64756B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالعنوان، الحي، أو الجمعية..."
              aria-label="بحث في المعرض"
              className="w-full rounded-lg border border-[#E7DEC9] bg-white pr-10 pl-3 py-2.5 text-sm text-[#17221C] placeholder:text-[#64756B] focus:border-[#1B4332] focus:outline-none"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as DonationCategory | "الكل")}
            aria-label="تصفية حسب التصنيف"
            className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm text-[#17221C] focus:border-[#1B4332] focus:outline-none"
          >
            <option value="الكل">جميع التصنيفات الخمسة</option>
            {DONATION_CATEGORY_LIST.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            aria-label="تصفية حسب المدينة"
            className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm text-[#17221C] focus:border-[#1B4332] focus:outline-none"
          >
            <option value="الكل">جميع المدن</option>
            {SAUDI_CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "الكل" | "متاح" | "مرتبط")}
            aria-label="تصفية حسب الحالة"
            className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm text-[#17221C] focus:border-[#1B4332] focus:outline-none"
          >
            <option value="الكل">جميع الحالات</option>
            <option value="متاح">
              {activeTab === "offers" ? "متاح للطلب" : "مفتوح للاحتياج"}
            </option>
            <option value="مرتبط">
              {activeTab === "offers" ? "قيد التنسيق / مكتمل" : "مكتمل"}
            </option>
          </select>
        </div>
      </div>

      {/* Offers & Needs Content with Smooth Tab Transition */}
      <AnimatePresence mode="wait">
        {activeTab === "offers" ? (
          <motion.div
            key="gallery-offers"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_SETTLE }}
          >
            {visibleOffers.length === 0 ? (
              <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-10 text-center space-y-3">
                <p className="text-base font-bold text-[#1B4332]">
                  لا توجد عروض مطابقة لمعايير البحث الحالية
                </p>
                <p className="text-sm text-[#4A5B51]">
                  يمكنك تغيير مرشحات البحث أو إضافة تبرع جديد من بوابة المتبرع.
                </p>
                <button
                  type="button"
                  onClick={() => onSwitchToRole("donor")}
                  className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-sm font-medium hover:bg-[#23533E] cursor-pointer"
                >
                  <span>إضافة قطعة للتبرع</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {visibleOffers.map((offer) => {
                  const isAvailable = offer.status === "منشور";
                  const acceptedRequestForActiveCharity =
                    isActivatedCharitySession &&
                    activeCharity &&
                    requests.find(
                      (r) =>
                        r.offerId === offer.id &&
                        r.charityId === activeCharity.id &&
                        r.contactRevealed
                    );
                  const isDonorOwner = donorSession?.phone === offer.donorPhone;
                  const canSeeContact = Boolean(acceptedRequestForActiveCharity || isDonorOwner);

                  return (
                    <motion.article
                      key={offer.id}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.18, ease: EASE_SETTLE }}
                      className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] overflow-hidden flex flex-col justify-between shadow-2xs hover:border-[#C8962E]/60 transition-colors"
                    >
                    <div>
                      {/* Image or Clean Domain Surface */}
                      <div className="aspect-[16/10] bg-[#E5EFE8] border-b border-[#E7DEC9] overflow-hidden">
                        {offer.photos.length > 0 ? (
                          <ResilientImage
                            src={offer.photos[0]}
                            alt={offer.title}
                            fallbackTitle={offer.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#1B4332] p-6 text-center">
                            <Package className="w-8 h-8 text-[#2D6A4F]" aria-hidden="true" />
                            <span className="text-xs font-medium text-[#4A5B51]">
                              {offer.category}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-5 space-y-3">
                        {/* Unboxed Metadata Line */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5B51]">
                          <span>
                            {offer.category} · {offer.city} · {offer.district}
                          </span>
                          <span
                            className={`font-semibold ${
                              isAvailable
                                ? "text-[#1B4332]"
                                : offer.status === "مكتمل ومغلق"
                                  ? "text-[#4A5B51]"
                                  : "text-[#B38222]"
                            }`}
                          >
                            {offer.status}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-[#1B4332] leading-snug">
                          {offer.title}
                        </h3>

                        <p className="text-sm text-[#33433A] leading-relaxed">
                          {offer.conditionSummary}
                        </p>

                        <div className="text-xs text-[#4A5B51] space-y-1 pt-2 border-t border-[#E7DEC9]">
                          <p>
                            <strong className="text-[#17221C]">الأبعاد:</strong> {offer.dimensions}
                          </p>
                          <p>
                            <strong className="text-[#17221C]">ملاحظات الصدق:</strong>{" "}
                            {offer.honestNotes}
                          </p>
                        </div>

                        {/* Privacy-enforced contact block */}
                        <div className="pt-2 border-t border-[#E7DEC9] text-xs">
                          {canSeeContact ? (
                            <div className="text-[#1B4332] space-y-1 font-medium">
                              <p className="flex items-center gap-1.5">
                                <Phone className="w-3.5 h-3.5 text-[#B38222]" aria-hidden="true" />
                                <span>
                                  المتبرع: {offer.donorName} ·{" "}
                                  <span dir="ltr" className="tabular-nums">
                                    {offer.donorPhone}
                                  </span>
                                </span>
                              </p>
                              <p className="text-[#4A5B51]">
                                وقت التواصل المفضل: {offer.preferredTime}
                              </p>
                            </div>
                          ) : (
                            <p className="flex items-center gap-1.5 text-[#64756B]">
                              <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>
                                بيانات التواصل والموقع التفصيلي تظهر للجمعية المعتمدة بعد قبول الطلب فقط.
                              </span>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div className="px-4 sm:px-5 py-3.5 bg-[#F3EDE0]/60 border-t border-[#E7DEC9] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {isAvailable ? (
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => handleOpenClaim(offer)}
                            className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-xs font-medium hover:bg-[#23533E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>طلب العرض</span>
                          </motion.button>
                        ) : (
                          <span className="text-xs font-medium text-[#4A5B51]">
                            {offer.claimedByCharityName
                              ? `مرتبط بـ ${offer.claimedByCharityName}`
                              : offer.status}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => setDetailOffer(offer)}
                          className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#E7DEC9] bg-[#FAF7F0] text-xs font-medium text-[#1B4332] hover:bg-[#E5EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>التفاصيل</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setReportTarget({
                            type: "عرض تبرع",
                            id: offer.id,
                            title: offer.title,
                          })
                        }
                        className="min-h-[40px] inline-flex items-center gap-1 px-2 py-2 text-xs text-[#64756B] hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>إبلاغ</span>
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </motion.div>
        ) : (
          <motion.div
            key="gallery-needs"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_SETTLE }}
          >
            {visibleNeeds.length === 0 ? (
              <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-10 text-center space-y-3">
                <p className="text-base font-bold text-[#1B4332]">
                  لا توجد احتياجات مطابقة لمعايير البحث الحالية
                </p>
                <p className="text-sm text-[#4A5B51]">
                  جرّب اختيار مدينة أخرى أو تصفح عروض التبرع المتاحة.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {visibleNeeds.map((need) => {
                  const progressPct = Math.min(
                    100,
                    Math.round((need.fulfilledQuantity / Math.max(1, need.quantity)) * 100)
                  );
                  const isOpen = need.status === "مفتوح";

                  return (
                    <motion.article
                      key={need.id}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.18, ease: EASE_SETTLE }}
                      className="rounded-2xl bg-[#E5EFE8]/55 border border-[#CFE0D5] p-5 sm:p-6 flex flex-col justify-between gap-5 hover:border-[#C8962E]/60 transition-colors"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5B51]">
                          <span>
                            {need.charityName} · {need.city}
                          </span>
                          <span
                            className={`font-semibold ${
                              need.priority === "عالية"
                                ? "text-[#9A3412]"
                                : need.priority === "متوسطة"
                                  ? "text-[#B38222]"
                                  : "text-[#1B4332]"
                            }`}
                          >
                            أولوية {need.priority}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <p className="text-xs font-medium text-[#64756B]">{need.category}</p>
                          <h3 className="text-lg sm:text-xl font-bold text-[#1B4332]">
                            {need.title}
                          </h3>
                        </div>

                        <p className="text-sm text-[#33433A] leading-relaxed">{need.notes}</p>

                        {/* Quantity Progress */}
                        <div className="pt-2 space-y-1.5">
                          <div className="flex items-center justify-between text-xs text-[#33433A]">
                            <span>الكمية المؤمّنة</span>
                            <span className="font-bold tabular-nums">
                              {need.fulfilledQuantity} من {need.quantity}
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-[#FAF7F0] overflow-hidden border border-[#CFE0D5]">
                            <div
                              className="h-full bg-[#1B4332] transition-all duration-300"
                              style={{ width: `${progressPct}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#CFE0D5] flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {isOpen ? (
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.96 }}
                              onClick={() => handleOpenPledge(need)}
                              className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-xs sm:text-sm font-medium hover:bg-[#23533E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <Send className="w-4 h-4" aria-hidden="true" />
                              <span>تبرع لهذا الاحتياج</span>
                            </motion.button>
                          ) : (
                            <span className="text-xs font-semibold text-[#1B4332]">
                              تم استيفاء الاحتياج
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => setDetailNeed(need)}
                            className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#CFE0D5] bg-[#FAF7F0] text-xs font-medium text-[#1B4332] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>التفاصيل</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setReportTarget({
                              type: "احتياج جمعية",
                              id: need.id,
                              title: need.title,
                            })
                          }
                          className="min-h-[40px] inline-flex items-center gap-1 px-2 py-2 text-xs text-[#64756B] hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>إبلاغ</span>
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Offer Detail Sheet (Mobile Bottom Sheet / Desktop Modal) */}
      <AnimatePresence>
        {detailOffer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setDetailOffer(null)}
            className="fixed inset-0 z-50 bg-[#112A1F]/55 flex items-end sm:items-center justify-center p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-offer-title"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 32, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_SETTLE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-t-3xl sm:rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-5 sm:p-6 space-y-4 shadow-xl max-h-[88vh] overflow-y-auto pb-safe"
            >
              <div className="w-10 h-1 rounded-full bg-[#E7DEC9] mx-auto sm:hidden" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#B38222]">
                    {detailOffer.category} · {detailOffer.city} · {detailOffer.district}
                  </p>
                  <h3 id="detail-offer-title" className="text-lg sm:text-xl font-bold text-[#1B4332]">
                    {detailOffer.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailOffer(null)}
                  className="p-1.5 rounded-lg text-[#4A5B51] hover:bg-[#F3EDE0] cursor-pointer"
                  aria-label="إغلاق"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {detailOffer.photos.length > 0 && (
                <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#E7DEC9] bg-[#E5EFE8]">
                  <ResilientImage
                    src={detailOffer.photos[0]}
                    alt={detailOffer.title}
                    fallbackTitle={detailOffer.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-2.5 text-sm text-[#33433A]">
                <p>
                  <strong className="text-[#1B4332]">الحالة:</strong> {detailOffer.conditionSummary}
                </p>
                <p>
                  <strong className="text-[#1B4332]">الأبعاد:</strong> {detailOffer.dimensions}
                </p>
                <p>
                  <strong className="text-[#1B4332]">ملاحظات الصدق:</strong> {detailOffer.honestNotes}
                </p>
                <p>
                  <strong className="text-[#1B4332]">الوقت المفضل:</strong> {detailOffer.preferredTime}
                </p>
              </div>

              <div className="rounded-xl bg-[#E5EFE8]/70 border border-[#CFE0D5] px-4 py-3 text-xs text-[#33433A] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#1B4332] shrink-0" aria-hidden="true" />
                <span>
                  تُحفظ خصوصية بيانات التواصل والموقع الدقيق ولا تظهر إلا للجمعية المفعّلة بعد قبول الطلب.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-2">
                {detailOffer.status === "منشور" && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = detailOffer;
                      setDetailOffer(null);
                      handleOpenClaim(target);
                    }}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] cursor-pointer"
                  >
                    <Building2 className="w-4 h-4" aria-hidden="true" />
                    <span>طلب العرض (للجمعية)</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setDetailOffer(null)}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E7DEC9] text-sm text-[#33433A] hover:bg-[#F3EDE0] cursor-pointer"
                >
                  إغلاق
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Need Detail Sheet (Mobile Bottom Sheet / Desktop Modal) */}
      <AnimatePresence>
        {detailNeed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setDetailNeed(null)}
            className="fixed inset-0 z-50 bg-[#112A1F]/55 flex items-end sm:items-center justify-center p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-need-title"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 32, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_SETTLE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-t-3xl sm:rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-5 sm:p-6 space-y-4 shadow-xl max-h-[88vh] overflow-y-auto pb-safe"
            >
              <div className="w-10 h-1 rounded-full bg-[#E7DEC9] mx-auto sm:hidden" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#B38222]">
                    {detailNeed.charityName} · {detailNeed.city}
                  </p>
                  <h3 id="detail-need-title" className="text-lg sm:text-xl font-bold text-[#1B4332]">
                    {detailNeed.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailNeed(null)}
                  className="p-1.5 rounded-lg text-[#4A5B51] hover:bg-[#F3EDE0] cursor-pointer"
                  aria-label="إغلاق"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2.5 text-sm text-[#33433A]">
                <p>
                  <strong className="text-[#1B4332]">التصنيف:</strong> {detailNeed.category}
                </p>
                <p>
                  <strong className="text-[#1B4332]">درجة الأولوية:</strong> {detailNeed.priority}
                </p>
                <p>
                  <strong className="text-[#1B4332]">الكمية المؤمّنة:</strong>{" "}
                  <span className="tabular-nums">
                    {detailNeed.fulfilledQuantity} من {detailNeed.quantity}
                  </span>
                </p>
                <p>
                  <strong className="text-[#1B4332]">التفاصيل:</strong> {detailNeed.notes}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-2">
                {detailNeed.status === "مفتوح" && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = detailNeed;
                      setDetailNeed(null);
                      handleOpenPledge(target);
                    }}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>تبرع لهذا الاحتياج</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setDetailNeed(null)}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E7DEC9] text-sm text-[#33433A] hover:bg-[#F3EDE0] cursor-pointer"
                >
                  إغلاق
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Claim Offer Sheet / Modal (Charity) */}
      <AnimatePresence>
        {claimModalOffer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setClaimModalOffer(null)}
            className="fixed inset-0 z-50 bg-[#112A1F]/55 flex items-end sm:items-center justify-center p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="claim-modal-title"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 32, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_SETTLE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-t-3xl sm:rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-5 sm:p-6 space-y-5 shadow-xl max-h-[88vh] overflow-y-auto pb-safe"
            >
              <div className="w-10 h-1 rounded-full bg-[#E7DEC9] mx-auto sm:hidden" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#B38222]">طلب عرض تبرع</p>
                  <h3 id="claim-modal-title" className="text-lg font-bold text-[#1B4332]">
                    {claimModalOffer.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setClaimModalOffer(null)}
                  className="p-1.5 rounded-lg text-[#4A5B51] hover:bg-[#F3EDE0] cursor-pointer"
                  aria-label="إغلاق"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {!isActivatedCharitySession ? (
                <div className="space-y-4 text-sm text-[#33433A]">
                  <p className="leading-relaxed">
                    {activeCharity
                      ? `حسابكم («${activeCharity.name}») حالياً بحالة «${activeCharity.status}»، ولا يمكن قبول أو طلب العروض حتى تقوم إدارة «عطاء» بتأكيد وتفعيل الحساب.`
                      : "طلب وقبول عروض التبرع مخصص لحسابات الجمعيات الخيرية المفعّلة بعد تسجيل الدخول باسم المستخدم وكلمة المرور."}
                  </p>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setClaimModalOffer(null)}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E7DEC9] text-sm text-[#33433A] hover:bg-[#F3EDE0] cursor-pointer"
                    >
                      إغلاق
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setClaimModalOffer(null);
                        onSwitchToRole("charity");
                      }}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] cursor-pointer"
                    >
                      الانتقال لبوابة الجمعية الخيرية
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitClaim} className="space-y-4">
                  <div className="rounded-xl bg-[#E5EFE8] border border-[#CFE0D5] px-4 py-3 text-xs sm:text-sm text-[#1B4332]">
                    مقدّم الطلب:{" "}
                    <strong>
                      {activeCharity.name} ({activeCharity.city})
                    </strong>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-[#17221C]">
                      ملاحظة لجدولة الاستلام (اختياري)
                    </label>
                    <textarea
                      rows={3}
                      value={claimNote}
                      onChange={(e) => setClaimNote(e.target.value)}
                      placeholder="مثال: القطعة مطابقة لاحتياج أسرة مسجلة لدينا ونرغب بالاستلام هذا الأسبوع."
                      className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm text-[#17221C]"
                    />
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setClaimModalOffer(null)}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E7DEC9] text-sm text-[#33433A] hover:bg-[#F3EDE0] cursor-pointer"
                    >
                      إلغاء
                    </button>
                    <button
                      type="submit"
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] cursor-pointer"
                    >
                      تأكيد طلب العرض
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pledge to Charity Need Sheet / Modal (Donor) */}
      <AnimatePresence>
        {pledgeModalNeed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setPledgeModalNeed(null)}
            className="fixed inset-0 z-50 bg-[#112A1F]/55 flex items-end sm:items-center justify-center p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pledge-modal-title"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 32, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_SETTLE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-t-3xl sm:rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-5 sm:p-6 space-y-5 shadow-xl max-h-[88vh] overflow-y-auto pb-safe"
            >
              <div className="w-10 h-1 rounded-full bg-[#E7DEC9] mx-auto sm:hidden" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#B38222]">
                    تبرع لاحتياج · {pledgeModalNeed.charityName}
                  </p>
                  <h3 id="pledge-modal-title" className="text-lg font-bold text-[#1B4332]">
                    {pledgeModalNeed.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPledgeModalNeed(null)}
                  className="p-1.5 rounded-lg text-[#4A5B51] hover:bg-[#F3EDE0] cursor-pointer"
                  aria-label="إغلاق"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitPledge} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-[#17221C]">الاسم</label>
                    <input
                      type="text"
                      value={pledgeName}
                      onChange={(e) => setPledgeName(e.target.value)}
                      placeholder="الاسم الكريم"
                      className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-[#17221C]">رقم الجوال</label>
                    <input
                      type="tel"
                      dir="ltr"
                      value={pledgePhone}
                      onChange={(e) => setPledgePhone(e.target.value)}
                      placeholder="05xxxxxxxx"
                      className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm text-right"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#17221C]">
                    الحي التقريبي ({pledgeModalNeed.city})
                  </label>
                  <input
                    type="text"
                    value={pledgeDistrict}
                    onChange={(e) => setPledgeDistrict(e.target.value)}
                    placeholder="مثال: حي الروضة"
                    className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#17221C]">
                    وصف القطعة وحالتها بصدق
                  </label>
                  <textarea
                    rows={3}
                    value={pledgeDesc}
                    onChange={(e) => setPledgeDesc(e.target.value)}
                    placeholder="اذكر الحالة والأبعاد التقريبية وأي ملاحظات مهمة..."
                    className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>

                {pledgeError && (
                  <p className="text-xs font-medium text-[#9A3412]" role="alert">
                    {pledgeError}
                  </p>
                )}

                <p className="text-xs text-[#4A5B51] flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>لن يظهر رقم جوالك للجمعية إلا عند مراجعة الطلب والموافقة عليه.</span>
                </p>

                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setPledgeModalNeed(null)}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E7DEC9] text-sm text-[#33433A] hover:bg-[#F3EDE0] cursor-pointer"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] cursor-pointer"
                  >
                    إرسال التبرع للجمعية
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Report Sheet / Modal */}
      <AnimatePresence>
        {reportTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setReportTarget(null)}
            className="fixed inset-0 z-50 bg-[#112A1F]/55 flex items-end sm:items-center justify-center p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-modal-title"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 32, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_SETTLE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-5 sm:p-6 space-y-5 shadow-xl max-h-[88vh] overflow-y-auto pb-safe"
            >
              <div className="w-10 h-1 rounded-full bg-[#E7DEC9] mx-auto sm:hidden" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-[#9A3412]" aria-hidden="true" />
                  <h3 id="report-modal-title" className="text-lg font-bold text-[#1B4332]">
                    رفع بلاغ للمراجعة
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setReportTarget(null)}
                  className="p-1.5 rounded-lg text-[#4A5B51] hover:bg-[#F3EDE0] cursor-pointer"
                  aria-label="إغلاق"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitReport} className="space-y-4">
                <p className="text-xs text-[#4A5B51]">
                  العنصر المبلغ عنه: <strong className="text-[#17221C]">{reportTarget.title}</strong>
                </p>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#17221C]">سبب البلاغ</label>
                  <select
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
                  >
                    <option value="بيانات غير واضحة">بيانات أو صور غير واضحة</option>
                    <option value="القطعة غير صالحة للاستخدام">القطعة تبدو غير صالحة للاستخدام</option>
                    <option value="محتوى مخالف أو تجاري">محتوى مخالف أو غرض تجاري</option>
                    <option value="طلب توضيح إضافي">ملاحظة أو طلب توضيح إضافي</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#17221C]">تفاصيل إضافية</label>
                  <textarea
                    rows={3}
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    placeholder="اكتب ملاحظتك لمساعدة فريق إشراف عطاء..."
                    className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setReportTarget(null)}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E7DEC9] text-sm text-[#33433A] cursor-pointer"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#9A3412] text-[#FAF7F0] text-sm font-semibold hover:bg-[#7C2D12] cursor-pointer"
                  >
                    إرسال البلاغ
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
