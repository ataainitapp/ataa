import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Camera,
  CheckCircle2,
  KeyRound,
  LogOut,
  Phone,
  PlusCircle,
  Trash2,
  User,
} from "lucide-react";
import { INITIATIVE_ASSETS } from "../../config/siteConfig";
import {
  DONATION_CATEGORY_LIST,
  SAUDI_CITIES,
  type CharityOrganization,
  type DonationCategory,
  type DonationOffer,
  type DonationRequest,
  type DonorSession,
} from "../../types/ataa";

interface DonorPortalViewProps {
  donorSession: DonorSession | null;
  offers: DonationOffer[];
  requests: DonationRequest[];
  charities: CharityOrganization[];
  onLogin: (session: DonorSession) => void;
  onLogout: () => void;
  onAddOffer: (payload: Omit<DonationOffer, "id" | "status" | "createdAt">) => void;
}

export function DonorPortalView({
  donorSession,
  offers,
  requests,
  charities,
  onLogin,
  onLogout,
  onAddOffer,
}: DonorPortalViewProps) {
  // Quick Mobile Login State
  const [phoneInput, setPhoneInput] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [authError, setAuthError] = useState("");

  // Workspace Tab
  const [donorTab, setDonorTab] = useState<"add" | "my-items">("my-items");

  // Add Offer Form State
  const [category, setCategory] = useState<DonationCategory>("أثاث غرف المعيشة");
  const [title, setTitle] = useState("");
  const [city, setCity] = useState<string>("الرياض");
  const [district, setDistrict] = useState("");
  const [conditionSummary, setConditionSummary] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [honestNotes, setHonestNotes] = useState("");
  const [preferredTime, setPreferredTime] = useState("مساءً من 4 إلى 9 م");
  const [photos, setPhotos] = useState<string[]>([]);
  const [formError, setFormError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleRequestOtp = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phoneInput.replace(/\s+/g, "");
    if (!/^05\d{8}$/.test(cleanPhone)) {
      setAuthError("يرجى إدخال رقم جوال صحيح يبدأ بـ 05 ومكون من 10 أرقام.");
      return;
    }
    setAuthError("");
    setOtpSent(true);
    setOtpInput("1234");
  };

  const handleVerifyOtp = (e: FormEvent) => {
    e.preventDefault();
    if (otpInput.trim() !== "1234") {
      setAuthError("رمز التحقق التجريبي الصحيح هو 1234.");
      return;
    }
    setAuthError("");
    onLogin({
      phone: phoneInput.replace(/\s+/g, ""),
      name: nameInput.trim() || "متبرع عطاء",
    });
    setDonorTab("add");
  };

  const handleDemoQuickLogin = () => {
    onLogin({
      name: "خالد العتيبي",
      phone: "0501234567",
    });
    setDonorTab("my-items");
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files)
      .slice(0, 3 - photos.length)
      .forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            setPhotos((prev) => [...prev, reader.result as string].slice(0, 3));
          }
        };
        reader.readAsDataURL(file);
      });
  };

  const handleAddSamplePhoto = () => {
    if (photos.length >= 3) return;
    setPhotos((prev) => [...prev, INITIATIVE_ASSETS.heroLiving].slice(0, 3));
  };

  const handleCreateOffer = (e: FormEvent) => {
    e.preventDefault();
    if (!donorSession) return;
    if (!title.trim() || !district.trim() || !conditionSummary.trim()) {
      setFormError("يرجى تعبئة عنوان القطعة والحي ووصف الحالة.");
      return;
    }
    setFormError("");
    onAddOffer({
      title: title.trim(),
      category,
      city,
      district: district.trim(),
      conditionSummary: conditionSummary.trim(),
      dimensions: dimensions.trim() || "مقاس قياسي",
      honestNotes: honestNotes.trim() || "لا توجد عيوب ظاهرة والقطعة جاهزة للاستخدام.",
      photos,
      donorName: donorSession.name,
      donorPhone: donorSession.phone,
      preferredTime: preferredTime.trim() || "حسب التنسيق",
    });

    setTitle("");
    setDistrict("");
    setConditionSummary("");
    setDimensions("");
    setHonestNotes("");
    setPhotos([]);
    setSuccessMsg("تم نشر إعلان التبرع في المعرض العام بنجاح، ويمكنك متابعة حالته من تبويب «تبرعاتي».");
    setDonorTab("my-items");
  };

  // If not logged in -> Quick Mobile Login Card
  if (!donorSession) {
    return (
      <div className="max-w-xl mx-auto">
        <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#B38222]">دور الفرد / المتبرع</p>
            <h2 className="text-2xl font-bold text-[#1B4332]">
              دخول سريع برقم الجوال
            </h2>
            <p className="text-sm text-[#4A5B51]">
              سجّل برقم جوالك بخطوة تحقق مبسطة لإضافة قطع للتبرع ومتابعة طلبات الجمعيات.
            </p>
          </div>

          {!otpSent ? (
            <form onSubmit={handleRequestOtp} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <label htmlFor="donor-phone" className="block text-sm font-medium text-[#17221C]">
                  رقم الجوال (10 أرقام)
                </label>
                <div className="relative">
                  <Phone
                    className="w-4 h-4 text-[#64756B] absolute right-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="donor-phone"
                    type="tel"
                    dir="ltr"
                    value={phoneInput}
                    onChange={(e) => {
                      setPhoneInput(e.target.value);
                      if (authError) setAuthError("");
                    }}
                    placeholder="05xxxxxxxx"
                    className="w-full rounded-lg border border-[#E7DEC9] bg-white pr-10 pl-4 py-3 text-sm text-right tabular-nums focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="donor-name" className="block text-sm font-medium text-[#17221C]">
                  الاسم (اختياري)
                </label>
                <input
                  id="donor-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="مثال: خالد العتيبي"
                  className="w-full rounded-lg border border-[#E7DEC9] bg-white px-4 py-3 text-sm focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              {authError && (
                <p className="text-xs font-medium text-[#9A3412]" role="alert">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[46px] rounded-lg bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] transition-colors cursor-pointer"
              >
                إرسال رمز التحقق السريع
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4" noValidate>
              <div className="rounded-xl bg-[#E5EFE8] border border-[#CFE0D5] p-4 text-xs sm:text-sm text-[#1B4332]">
                تم إرسال رمز تحقق تجريبي للرقم{" "}
                <strong dir="ltr" className="tabular-nums">
                  {phoneInput}
                </strong>{" "}
                · الرمز التجريبي للمعاينة: <strong className="tabular-nums">1234</strong>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="donor-otp" className="block text-sm font-medium text-[#17221C]">
                  رمز التحقق (4 أرقام)
                </label>
                <div className="relative">
                  <KeyRound
                    className="w-4 h-4 text-[#64756B] absolute right-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="donor-otp"
                    type="text"
                    dir="ltr"
                    maxLength={4}
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    className="w-full rounded-lg border border-[#E7DEC9] bg-white pr-10 pl-4 py-3 text-center text-base tracking-[0.4em] font-bold tabular-nums focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
              </div>

              {authError && (
                <p className="text-xs font-medium text-[#9A3412]" role="alert">
                  {authError}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 min-h-[46px] rounded-lg bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] transition-colors cursor-pointer"
                >
                  تأكيد والدخول
                </button>
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="min-h-[46px] px-4 rounded-lg border border-[#E7DEC9] text-sm text-[#33433A] hover:bg-[#F3EDE0] cursor-pointer"
                >
                  تغيير الرقم
                </button>
              </div>
            </form>
          )}

          {/* 1-Click Demo Donor Entry */}
          <div className="pt-5 border-t border-[#E7DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs text-[#4A5B51]">
              للمعاينة السريعة بدون كتابة رقم:
            </span>
            <button
              type="button"
              onClick={handleDemoQuickLogin}
              className="min-h-[40px] px-4 py-2 rounded-lg border border-[#CFE0D5] bg-[#E5EFE8] text-xs font-semibold text-[#1B4332] hover:bg-[#CFE0D5] transition-colors cursor-pointer"
            >
              دخول بحساب تجريبي (خالد العتيبي · 0501234567)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Logged-in Donor Data
  const myOffers = offers.filter((o) => o.donorPhone === donorSession.phone);
  const myRequests = requests.filter((r) => r.donorPhone === donorSession.phone);

  return (
    <div className="space-y-6">
      {/* Donor Account Bar */}
      <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#E5EFE8] border border-[#CFE0D5] flex items-center justify-center text-[#1B4332]">
            <User className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-base font-bold text-[#1B4332]">{donorSession.name}</p>
            <p className="text-xs text-[#4A5B51] tabular-nums" dir="ltr">
              {donorSession.phone}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex p-1 rounded-lg bg-[#F3EDE0] border border-[#E7DEC9]">
            <button
              type="button"
              onClick={() => setDonorTab("my-items")}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                donorTab === "my-items"
                  ? "bg-[#1B4332] text-[#FAF7F0]"
                  : "text-[#33433A] hover:text-[#1B4332]"
              }`}
            >
              تبرعاتي وطلباتي ({myOffers.length})
            </button>
            <button
              type="button"
              onClick={() => setDonorTab("add")}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                donorTab === "add"
                  ? "bg-[#1B4332] text-[#FAF7F0]"
                  : "text-[#33433A] hover:text-[#1B4332]"
              }`}
            >
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              <span>إضافة قطعة للتبرع</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E7DEC9] text-xs font-medium text-[#4A5B51] hover:bg-[#F3EDE0] cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>خروج</span>
          </button>
        </div>
      </div>

      {successMsg && (
        <div
          role="status"
          className="rounded-xl bg-[#E5EFE8] border border-[#CFE0D5] px-5 py-3.5 text-sm text-[#1B4332] flex items-center gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-[#1B4332] shrink-0" aria-hidden="true" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Tab 1: Add New Donation Offer */}
      {donorTab === "add" && (
        <form
          onSubmit={handleCreateOffer}
          className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 sm:p-8 space-y-6"
          noValidate
        >
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-[#1B4332]">إضافة قطعة للتبرع</h3>
            <p className="text-sm text-[#4A5B51]">
              املأ التفاصيل بوضوح وأمانة لتيسير مراجعة الجمعية الخيرية وتنسيق الاستلام.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#17221C]">التصنيف</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as DonationCategory)}
                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
              >
                {DONATION_CATEGORY_LIST.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#17221C]">عنوان القطعة</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثال: كنبة صالة ثلاثية بحالة ممتازة"
                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#17221C]">المدينة</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
              >
                {SAUDI_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#17221C]">الحي السكني</label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="مثال: حي الياسمين"
                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#17221C]">
                وصف الحالة والأبعاد
              </label>
              <input
                type="text"
                value={conditionSummary}
                onChange={(e) => setConditionSummary(e.target.value)}
                placeholder="مثال: نظيفة وتعمل بكفاءة، استخدام سنة واحدة"
                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#17221C]">
                الأبعاد التقريبية
              </label>
              <input
                type="text"
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                placeholder="مثال: 200 × 90 سم"
                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#17221C]">
                ملاحظات أو عيوب بصدق
              </label>
              <textarea
                rows={3}
                value={honestNotes}
                onChange={(e) => setHonestNotes(e.target.value)}
                placeholder="اذكر أي خدوش أو عيوب أو تفاصيل نقل بصدق..."
                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#17221C]">
                أوقات التواصل المفضلة
              </label>
              <input
                type="text"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
              />
              <p className="text-xs text-[#64756B] pt-1">
                لن يظهر رقم جوالك للعموم، بل للجمعية المعتمدة بعد قبول الطلب فقط.
              </p>
            </div>
          </div>

          {/* Photos Upload */}
          <div className="space-y-3 pt-2 border-t border-[#E7DEC9]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-sm font-medium text-[#17221C]">
                صور القطعة (حتى 3 صور)
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E5EFE8] border border-[#CFE0D5] text-xs font-semibold text-[#1B4332] hover:bg-[#CFE0D5] cursor-pointer">
                  <Camera className="w-4 h-4" aria-hidden="true" />
                  <span>رفع صور من الجهاز</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>
                <button
                  type="button"
                  onClick={handleAddSamplePhoto}
                  className="px-3 py-2 rounded-lg border border-[#E7DEC9] text-xs text-[#4A5B51] hover:bg-[#F3EDE0] cursor-pointer"
                >
                  إرفاق صورة معاينة
                </button>
              </div>
            </div>

            {photos.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {photos.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative w-24 h-20 rounded-lg overflow-hidden border border-[#E7DEC9]"
                  >
                    <img src={src} alt={`معاينة ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                      className="absolute top-1 left-1 w-6 h-6 rounded-md bg-[#112A1F]/80 text-white flex items-center justify-center cursor-pointer"
                      aria-label="حذف الصورة"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {formError && (
            <p className="text-xs font-medium text-[#9A3412]" role="alert">
              {formError}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="w-full sm:w-auto min-h-[46px] px-7 py-3 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] transition-colors cursor-pointer"
            >
              نشر إعلان التبرع
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Donor's Offers & Pledges Tracker */}
      {donorTab === "my-items" && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#1B4332]">إعلاناتي المعروضة</h3>
            {myOffers.length === 0 ? (
              <div className="py-6 text-center space-y-3">
                <p className="text-sm text-[#4A5B51]">لم تقم بإضافة أي قطع للتبرع بعد.</p>
                <button
                  type="button"
                  onClick={() => setDonorTab("add")}
                  className="px-4 py-2 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-xs font-semibold cursor-pointer"
                >
                  أضف أول قطعة للتبرع
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#E7DEC9]">
                {myOffers.map((offer) => {
                  const linkedReq = requests.find((r) => r.offerId === offer.id);
                  const linkedCharity = offer.claimedByCharityId
                    ? charities.find((c) => c.id === offer.claimedByCharityId)
                    : undefined;

                  return (
                    <div
                      key={offer.id}
                      className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <p className="text-xs text-[#64756B]">
                          {offer.category} · {offer.city} · {offer.district} ·{" "}
                          <span className="tabular-nums">{offer.createdAt}</span>
                        </p>
                        <h4 className="text-base font-bold text-[#1B4332]">{offer.title}</h4>
                        {offer.pickupSchedule && (
                          <p className="text-xs font-medium text-[#1B4332]">
                            موعد الاستلام المجدول: {offer.pickupSchedule}
                          </p>
                        )}
                        {linkedReq?.contactRevealed && linkedCharity && (
                          <p className="text-xs text-[#33433A]">
                            التنسيق مع: {linkedCharity.name} — جوال المسؤول:{" "}
                            <span dir="ltr" className="font-semibold tabular-nums">
                              {linkedCharity.managerPhone}
                            </span>
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          className={`text-xs font-semibold px-3 py-1.5 rounded-md border ${
                            offer.status === "منشور"
                              ? "bg-[#E5EFE8] border-[#CFE0D5] text-[#1B4332]"
                              : offer.status === "مكتمل ومغلق"
                                ? "bg-[#F3EDE0] border-[#E7DEC9] text-[#4A5B51]"
                                : offer.status === "موقوف"
                                  ? "bg-[#FEF2F2] border-[#FECACA] text-[#9A3412]"
                                  : "bg-[#F7EEDB] border-[#E7DEC9] text-[#B38222]"
                          }`}
                        >
                          {offer.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Direct Pledges to Charity Needs */}
          {myRequests.filter((r) => r.type === "تبرع فرد لاحتياج").length > 0 && (
            <div className="rounded-2xl bg-[#E5EFE8]/55 border border-[#CFE0D5] p-6 space-y-4">
              <h3 className="text-lg font-bold text-[#1B4332]">
                تبرعاتي الموجهة لاحتياجات الجمعيات
              </h3>
              <div className="divide-y divide-[#CFE0D5]">
                {myRequests
                  .filter((r) => r.type === "تبرع فرد لاحتياج")
                  .map((req) => {
                    const charity = charities.find((c) => c.id === req.charityId);
                    return (
                      <div
                        key={req.id}
                        className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <p className="text-xs text-[#4A5B51]">{req.charityName}</p>
                          <h4 className="text-sm font-bold text-[#1B4332]">{req.itemTitle}</h4>
                          <p className="text-xs text-[#33433A]">{req.itemDescription}</p>
                          {req.charityResponseNote && (
                            <p className="text-xs text-[#1B4332] font-medium">
                              رد الجمعية: {req.charityResponseNote}
                            </p>
                          )}
                          {req.contactRevealed && charity && (
                            <p className="text-xs text-[#1B4332]">
                              تواصل الجمعية:{" "}
                              <span dir="ltr" className="font-semibold tabular-nums">
                                {charity.managerPhone}
                              </span>
                            </p>
                          )}
                        </div>

                        <span className="self-start sm:self-center text-xs font-semibold text-[#1B4332]">
                          {req.status}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
