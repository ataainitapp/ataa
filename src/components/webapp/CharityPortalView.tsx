import { useState, type FormEvent } from "react";
import {
  Building2,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  PackageCheck,
  Phone,
  PlusCircle,
  ShieldAlert,
  User,
  XCircle,
} from "lucide-react";
import {
  hashCharityPassword,
  normalizeCharityUsername,
} from "../../utils/passwordHash";
import {
  DONATION_CATEGORY_LIST,
  SAUDI_CITIES,
  type CharityNeed,
  type CharityOrganization,
  type DonationCategory,
  type DonationOffer,
  type DonationRequest,
  type NeedPriority,
} from "../../types/ataa";

interface CharityPortalViewProps {
  charities: CharityOrganization[];
  activeCharity: CharityOrganization | null;
  needs: CharityNeed[];
  offers: DonationOffer[];
  requests: DonationRequest[];
  onLoginCharity: (
    username: string,
    password: string
  ) => Promise<
    { ok: true; charity: CharityOrganization } | { ok: false; message: string }
  >;
  onLogoutCharity: () => void;
  onRegisterCharity: (
    payload: Omit<CharityOrganization, "id" | "status" | "createdAt">
  ) => CharityOrganization;
  onAddNeed: (
    payload: Omit<CharityNeed, "id" | "fulfilledQuantity" | "status" | "createdAt">
  ) => void;
  onUpdateNeed: (
    needId: string,
    updates: Partial<Pick<CharityNeed, "quantity" | "priority" | "notes" | "status">>
  ) => void;
  onClaimOffer: (offerId: string, charity: CharityOrganization, note: string) => void;
  onRespondRequest: (
    requestId: string,
    action:
      | { kind: "accept"; note?: string }
      | { kind: "decline"; reason: string }
      | { kind: "schedule"; pickupDate: string; pickupWindow: string }
      | { kind: "complete" }
  ) => void;
}

export function CharityPortalView({
  charities,
  activeCharity,
  needs,
  offers,
  requests,
  onLoginCharity,
  onLogoutCharity,
  onRegisterCharity,
  onAddNeed,
  onUpdateNeed,
  onClaimOffer,
  onRespondRequest,
}: CharityPortalViewProps) {
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [dashTab, setDashTab] = useState<"needs" | "incoming" | "schedule">("incoming");

  // Charity Login Form State
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Registration Form State
  const [regName, setRegName] = useState("");
  const [regLicense, setRegLicense] = useState("");
  const [regCity, setRegCity] = useState<string>("الرياض");
  const [regAddress, setRegAddress] = useState("");
  const [regManager, setRegManager] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regDesc, setRegDesc] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState("");

  // New Need Form State
  const [needTitle, setNeedTitle] = useState("");
  const [needCategory, setNeedCategory] =
    useState<DonationCategory>("أثاث غرف المعيشة");
  const [needQty, setNeedQty] = useState(2);
  const [needPriority, setNeedPriority] = useState<NeedPriority>("عالية");
  const [needNotes, setNeedNotes] = useState("");
  const [needError, setNeedError] = useState("");

  // Decline / Schedule inline controls
  const [decliningReqId, setDecliningReqId] = useState<string | null>(null);
  const [declineReason, setDeclineReason] = useState(
    "عدم ملاءمة المقاسات لاحتياج الأسر حالياً"
  );
  const [schedulingReqId, setSchedulingReqId] = useState<string | null>(null);
  const [pickupDate, setPickupDate] = useState("2026-12-20");
  const [pickupWindow, setPickupWindow] = useState("4:00 - 6:00 مساءً");

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!loginUsername.trim() || !loginPassword) {
      setLoginError("يرجى إدخال اسم المستخدم وكلمة المرور الخاصة بالجمعية.");
      return;
    }

    setLoginError("");
    setIsLoggingIn(true);
    try {
      const result = await onLoginCharity(loginUsername, loginPassword);
      if (result.ok) {
        setLoginPassword("");
        setRegSuccess("");
      } else {
        setLoginError(result.message);
      }
    } catch {
      setLoginError("تعذر التحقق من بيانات الدخول، يرجى المحاولة مرة أخرى.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleRegisterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (
      !regName.trim() ||
      !regLicense.trim() ||
      !regAddress.trim() ||
      !regManager.trim() ||
      (!regPhone.trim() && !regEmail.trim())
    ) {
      setRegError(
        "يرجى تعبئة اسم الجمعية، رقم الترخيص، الحي/العنوان، اسم المسؤول، ووسيلة التواصل."
      );
      return;
    }

    const cleanUsername = normalizeCharityUsername(regUsername);
    if (!cleanUsername || !/^[a-z0-9._-]{3,32}$/.test(cleanUsername)) {
      setRegError(
        "يرجى اختيار اسم مستخدم إنجليزي مناسب (3 أحرف على الأقل، أحرف وأرقام أو . _ -)."
      );
      return;
    }
    if (cleanUsername === "ataa_admin") {
      setRegError("اسم المستخدم هذا محجوز للإدارة؛ يرجى اختيار اسم مستخدم آخر.");
      return;
    }
    const usernameExists = charities.some(
      (c) => normalizeCharityUsername(c.username) === cleanUsername
    );
    if (usernameExists) {
      setRegError("اسم المستخدم مسجل مسبقاً لجمعية أخرى؛ يرجى اختيار اسم مختلف.");
      return;
    }

    if (regPassword.length < 6) {
      setRegError("يجب ألا تقل كلمة المرور عن 6 أحرف أو أرقام.");
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setRegError("كلمتا المرور غير متطابقتين.");
      return;
    }

    setRegError("");
    setIsRegistering(true);
    try {
      const passwordHash = await hashCharityPassword(cleanUsername, regPassword);
      const created = onRegisterCharity({
        name: regName.trim(),
        licenseNumber: regLicense.trim(),
        city: regCity,
        address: regAddress.trim(),
        managerName: regManager.trim(),
        managerPhone: regPhone.trim() || "غير مضاف",
        managerEmail: regEmail.trim() || "غير مضاف",
        username: cleanUsername,
        passwordHash,
        description: regDesc.trim() || "جمعية خيرية مسجلة للمشاركة في مبادرة عطاء.",
      });

      setRegName("");
      setRegLicense("");
      setRegAddress("");
      setRegManager("");
      setRegPhone("");
      setRegEmail("");
      setRegDesc("");
      setRegUsername("");
      setRegPassword("");
      setRegConfirmPassword("");

      setLoginUsername(created.username);
      setLoginPassword("");
      setRegSuccess(
        `تم استلام طلب تسجيل «${created.name}» بنجاح بحالة «بانتظار مراجعة وتفعيل الإدارة». لن يتم تفعيل الحساب أو السماح بالدخول إلى لوحة الإدارة الكاملة لقبول العروض أو إضافة الاحتياجات حتى تقوم إدارة «عطاء» بمراجعة بياناتكم وتأكيدها وتفعيلها.`
      );
      setAuthTab("login");
    } catch {
      setRegError("حدث خطأ أثناء تجهيز بيانات الحساب، يرجى المحاولة مجدداً.");
    } finally {
      setIsRegistering(false);
    }
  };

  const handleCreateNeed = (e: FormEvent) => {
    e.preventDefault();
    if (!activeCharity || activeCharity.status !== "مفعّلة ومعتمدة") return;
    if (!needTitle.trim()) {
      setNeedError("يرجى كتابة نوع القطعة المطلوبة.");
      return;
    }
    setNeedError("");
    onAddNeed({
      charityId: activeCharity.id,
      charityName: activeCharity.name,
      city: activeCharity.city,
      title: needTitle.trim(),
      category: needCategory,
      quantity: Math.max(1, needQty),
      priority: needPriority,
      notes: needNotes.trim() || "مطلوب لصالح الأسر المسجلة لدى الجمعية.",
    });
    setNeedTitle("");
    setNeedQty(2);
    setNeedNotes("");
  };

  const charityNeeds = activeCharity
    ? needs.filter((n) => n.charityId === activeCharity.id)
    : [];
  const charityRequests = activeCharity
    ? requests.filter((r) => r.charityId === activeCharity.id)
    : [];
  const availableOffers = offers.filter((o) => o.status === "منشور");

  // ---------------------------------------------------------------------------
  // 1. Unauthenticated State: Login Gate OR New Charity Registration
  // ---------------------------------------------------------------------------
  if (!activeCharity) {
    return (
      <div className="space-y-6">
        {/* Top Mode Switcher */}
        <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5EFE8] border border-[#CFE0D5] flex items-center justify-center text-[#1B4332] shrink-0">
              <Building2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#1B4332]">بوابة الجمعيات الخيرية</h2>
              <p className="text-xs text-[#4A5B51]">
                الدخول إلى لوحة الجمعية مخصص للحسابات المسجلة والمفعّلة من قِبل إدارة «عطاء».
              </p>
            </div>
          </div>

          <div className="inline-flex p-1 rounded-lg bg-[#F3EDE0] border border-[#E7DEC9] self-start">
            <button
              type="button"
              onClick={() => {
                setAuthTab("login");
                setRegError("");
              }}
              className={`min-h-[40px] px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                authTab === "login"
                  ? "bg-[#1B4332] text-[#FAF7F0]"
                  : "text-[#33433A] hover:text-[#1B4332]"
              }`}
            >
              تسجيل دخول الجمعية
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab("register");
                setLoginError("");
              }}
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                authTab === "register"
                  ? "bg-[#1B4332] text-[#FAF7F0]"
                  : "text-[#33433A] hover:text-[#1B4332]"
              }`}
            >
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              <span>تسجيل جمعية جديدة</span>
            </button>
          </div>
        </div>

        {regSuccess && (
          <div
            role="status"
            className="rounded-2xl bg-[#F7EEDB] border border-[#C8962E]/40 px-5 py-4 flex items-start gap-3 text-sm text-[#17221C]"
          >
            <CheckCircle2
              className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-bold text-[#1B4332]">تم استلام طلب التسجيل</p>
              <p className="text-xs sm:text-sm text-[#33433A] leading-relaxed">{regSuccess}</p>
            </div>
          </div>
        )}

        {/* Tab A: Charity Login Card */}
        {authTab === "login" && (
          <div className="max-w-md mx-auto py-2 sm:py-4">
            <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="space-y-3 text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-[#1B4332] text-[#D8AC4D] flex items-center justify-center">
                  <Building2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#B38222]">
                    حسابات الجمعيات المعتمدة
                  </p>
                  <h3
                    className="text-2xl font-bold text-[#1B4332]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    تسجيل دخول الجمعية الخيرية
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A5B51] leading-relaxed">
                    أدخل اسم المستخدم وكلمة المرور لمتابعة حالة الاعتماد أو إدارة احتياجات الجمعية والعروض الواردة.
                  </p>
                </div>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
                <div className="space-y-1.5">
                  <label
                    htmlFor="charity-login-username"
                    className="block text-sm font-medium text-[#17221C]"
                  >
                    اسم المستخدم
                  </label>
                  <div className="relative">
                    <User
                      className="w-4 h-4 text-[#64756B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="charity-login-username"
                      type="text"
                      autoComplete="username"
                      dir="ltr"
                      value={loginUsername}
                      onChange={(e) => {
                        setLoginUsername(e.target.value);
                        if (loginError) setLoginError("");
                      }}
                      placeholder="charity_username"
                      className="w-full rounded-lg border border-[#E7DEC9] bg-white pr-10 pl-4 py-3 text-sm text-right text-[#17221C] placeholder:text-[#64756B]/60 focus:border-[#1B4332] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="charity-login-password"
                    className="block text-sm font-medium text-[#17221C]"
                  >
                    كلمة المرور
                  </label>
                  <div className="relative">
                    <Lock
                      className="w-4 h-4 text-[#64756B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="charity-login-password"
                      type={showLoginPassword ? "text" : "password"}
                      autoComplete="current-password"
                      dir="ltr"
                      value={loginPassword}
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        if (loginError) setLoginError("");
                      }}
                      placeholder="••••••••••••"
                      className="w-full rounded-lg border border-[#E7DEC9] bg-white pr-10 pl-11 py-3 text-sm text-right text-[#17221C] placeholder:text-[#64756B]/60 focus:border-[#1B4332] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((prev) => !prev)}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[#64756B] hover:text-[#1B4332] hover:bg-[#F3EDE0] transition-colors cursor-pointer"
                      aria-label={
                        showLoginPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
                      }
                    >
                      {showLoginPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <div
                    role="alert"
                    className="rounded-lg bg-[#FEF2F2] border border-[#FECACA] px-4 py-2.5 text-xs font-medium text-[#9A3412]"
                  >
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isLoggingIn ? "جارٍ التحقق..." : "تسجيل الدخول للوحة الجمعية"}
                </button>
              </form>

              <div className="pt-4 border-t border-[#E7DEC9] text-center space-y-2.5">
                <p className="text-xs text-[#4A5B51]">
                  لم تسجل جمعيتكم في المبادرة بعد؟
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab("register");
                    setLoginError("");
                  }}
                  className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-[#1B4332]/25 text-xs font-semibold text-[#1B4332] hover:bg-[#E5EFE8] transition-colors cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>تسجيل جمعية خيرية جديدة</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab B: New Charity Registration Form */}
        {authTab === "register" && (
          <form
            onSubmit={handleRegisterSubmit}
            className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 sm:p-8 space-y-6"
            noValidate
          >
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#B38222]">انضمام الجمعيات</p>
              <h3 className="text-2xl font-bold text-[#1B4332]">
                تسجيل جمعية خيرية جديدة
              </h3>
              <p className="text-sm text-[#4A5B51]">
                بعد إرسال الطلب يُنشأ الحساب بحالة «بانتظار مراجعة وتفعيل الإدارة»، ولا يُسمح بقبول العروض أو إضافة الاحتياجات حتى تؤكد إدارة «عطاء» البيانات وتفعّل الحساب.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#17221C]">
                  اسم الجمعية *
                </label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="مثال: جمعية البر الأهلية"
                  className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#17221C]">
                  رقم الترخيص / بيانات الاعتماد *
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={regLicense}
                  onChange={(e) => setRegLicense(e.target.value)}
                  placeholder="TR-00000"
                  className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm text-right tabular-nums"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#17221C]">المدينة *</label>
                <select
                  value={regCity}
                  onChange={(e) => setRegCity(e.target.value)}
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
                <label className="block text-sm font-medium text-[#17221C]">
                  الحي / العنوان التفصيلي *
                </label>
                <input
                  type="text"
                  value={regAddress}
                  onChange={(e) => setRegAddress(e.target.value)}
                  placeholder="الحي، الشارع، رقم المبنى"
                  className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#17221C]">
                  بيانات المسؤول (الاسم) *
                </label>
                <input
                  type="text"
                  value={regManager}
                  onChange={(e) => setRegManager(e.target.value)}
                  placeholder="الاسم الثلاثي للمسؤول"
                  className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#17221C]">
                  رقم التواصل (الجوال) *
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="05xxxxxxxx"
                  className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm text-right tabular-nums"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#17221C]">
                  البريد الإلكتروني للجمعية
                </label>
                <input
                  type="email"
                  dir="ltr"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="contact@charity.org"
                  className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm text-right"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#17221C]">
                  وصف مختصر عن نطاق عمل الجمعية
                </label>
                <input
                  type="text"
                  value={regDesc}
                  onChange={(e) => setRegDesc(e.target.value)}
                  placeholder="نبذة عن الفئات المستفيدة ومجال الدعم"
                  className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            {/* Account Credentials Section */}
            <div className="pt-5 border-t border-[#E7DEC9] space-y-4">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-[#1B4332]">
                  بيانات الدخول الخاصة بحساب الجمعية
                </h4>
                <p className="text-xs text-[#4A5B51]">
                  تُحفظ كلمة المرور بتجزئة مشفرة محلياً ولا تُخزن كنص ظاهر، وتُستخدم لاحقاً لتسجيل الدخول إلى لوحة الجمعية.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#17221C]">
                    اسم المستخدم *
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    autoComplete="username"
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    placeholder="albir_charity"
                    className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm text-right"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#17221C]">
                    كلمة المرور *
                  </label>
                  <div className="relative">
                    <input
                      type={showRegPassword ? "text" : "password"}
                      dir="ltr"
                      autoComplete="new-password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="6 أحرف فأكثر"
                      className="w-full rounded-lg border border-[#E7DEC9] bg-white pl-10 pr-3.5 py-2.5 text-sm text-right"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword((prev) => !prev)}
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[#64756B] hover:text-[#1B4332] cursor-pointer"
                      aria-label={
                        showRegPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
                      }
                    >
                      {showRegPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#17221C]">
                    تأكيد كلمة المرور *
                  </label>
                  <input
                    type={showRegPassword ? "text" : "password"}
                    dir="ltr"
                    autoComplete="new-password"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="إعادة كتابة كلمة المرور"
                    className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm text-right"
                  />
                </div>
              </div>
            </div>

            {regError && (
              <div
                role="alert"
                className="rounded-lg bg-[#FEF2F2] border border-[#FECACA] px-4 py-2.5 text-xs font-medium text-[#9A3412]"
              >
                {regError}
              </div>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setAuthTab("login")}
                className="px-4 py-2.5 rounded-lg border border-[#E7DEC9] text-sm text-[#33433A] hover:bg-[#F3EDE0] cursor-pointer"
              >
                العودة لتسجيل الدخول
              </button>
              <button
                type="submit"
                disabled={isRegistering}
                className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] disabled:opacity-60 cursor-pointer"
              >
                {isRegistering ? "جارٍ إرسال الطلب..." : "إرسال طلب التسجيل للمراجعة"}
              </button>
            </div>
          </form>
        )}
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 2. Authenticated Charity NOT Yet Activated ("بانتظار مراجعة وتفعيل الإدارة" / Suspended / Rejected)
  // ---------------------------------------------------------------------------
  if (activeCharity.status !== "مفعّلة ومعتمدة") {
    const isRejected = activeCharity.status === "مرفوضة";
    const isNeedsCompletion = activeCharity.status === "مطلوب استكمال / تعليق";

    return (
      <div className="space-y-6">
        {/* Logged-in Account Header with Logout */}
        <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F7EEDB] border border-[#E7DEC9] flex items-center justify-center text-[#B38222] shrink-0">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#64756B]">
                <span dir="ltr">@{activeCharity.username}</span>
                <span>·</span>
                <span className="tabular-nums">ترخيص {activeCharity.licenseNumber}</span>
              </div>
              <h2 className="text-lg font-bold text-[#1B4332]">{activeCharity.name}</h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogoutCharity}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2]/60 text-xs font-semibold text-[#9A3412] hover:bg-[#FEF2F2] transition-colors self-start sm:self-center cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>تسجيل الخروج</span>
          </button>
        </div>

        {/* Clear Account Status Gate */}
        <div
          className={`rounded-2xl border p-6 sm:p-8 space-y-5 ${
            isRejected
              ? "bg-[#FEF2F2] border-[#FECACA]"
              : "bg-[#F7EEDB] border-[#E7DEC9]"
          }`}
        >
          <div className="flex items-start gap-3.5">
            {isRejected || isNeedsCompletion ? (
              <ShieldAlert className="w-6 h-6 text-[#9A3412] shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <Clock className="w-6 h-6 text-[#B38222] shrink-0 mt-0.5" aria-hidden="true" />
            )}

            <div className="space-y-2">
              <p className="text-xs font-bold text-[#9A3412]">
                حالة الحساب الحالية: {activeCharity.status}
              </p>
              <h3 className="text-xl font-bold text-[#1B4332]">
                {isRejected
                  ? "تعذر اعتماد وتفعيل حساب الجمعية"
                  : isNeedsCompletion
                    ? "الحساب معلق مؤقتاً لحين استكمال البيانات"
                    : "حسابكم قيد المراجعة والتفعيل من إدارة «عطاء»"}
              </h3>
              <p className="text-sm text-[#33433A] leading-relaxed">
                {isRejected
                  ? "لا يمكن استخدام أدوات قبول العروض أو تقديم الاحتياجات لعدم اعتماد الطلب، يرجى مراجعة ملاحظة الإدارة أدناه."
                  : isNeedsCompletion
                    ? "تم تعليق تفعيل الحساب مؤقتاً. لا يمكن حالياً قبول العروض أو تقديم الاحتياجات حتى تتم مراجعة وتأكيد استكمال المتطلبات من إدارة «عطاء»."
                    : "حسابكم قيد المراجعة والتفعيل من إدارة «عطاء» — لا يمكن حالياً قبول العروض أو تقديم الاحتياجات أو الوصول إلى لوحة الإدارة المستقلة حتى يتم تأكيد الحساب وتفعيله."}
              </p>

              {activeCharity.adminNote && (
                <div className="rounded-xl bg-white/80 border border-[#E7DEC9] px-4 py-3 text-xs sm:text-sm text-[#9A3412] font-medium">
                  ملاحظة إدارة «عطاء»: {activeCharity.adminNote}
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E7DEC9] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-[#4A5B51]">
            <div>
              <strong className="text-[#17221C]">المدينة والحي:</strong> {activeCharity.city} —{" "}
              {activeCharity.address}
            </div>
            <div>
              <strong className="text-[#17221C]">المسؤول:</strong> {activeCharity.managerName}
            </div>
            <div>
              <strong className="text-[#17221C]">التواصل:</strong>{" "}
              <span dir="ltr" className="tabular-nums">
                {activeCharity.managerPhone}
              </span>
              {activeCharity.managerEmail && activeCharity.managerEmail !== "غير مضاف"
                ? ` · ${activeCharity.managerEmail}`
                : ""}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 3. Authenticated & Activated Charity Full Dashboard ("مفعّلة ومعتمدة")
  // ---------------------------------------------------------------------------
  return (
    <div className="space-y-6">
      {/* Approved Charity Workspace Header + Sub-tabs + Logout */}
      <div className="rounded-2xl bg-[#E5EFE8] border border-[#CFE0D5] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#1B4332]">
              <span className="font-semibold">جمعية مفعّلة ومعتمدة</span>
              <span>·</span>
              <span className="tabular-nums">ترخيص {activeCharity.licenseNumber}</span>
              <span>·</span>
              <span>{activeCharity.city}</span>
              <span>·</span>
              <span dir="ltr">@{activeCharity.username}</span>
            </div>
            <h2 className="text-xl font-bold text-[#1B4332]">{activeCharity.name}</h2>
            <p className="text-xs sm:text-sm text-[#33433A]">
              المسؤول: {activeCharity.managerName} ·{" "}
              <span dir="ltr" className="tabular-nums">
                {activeCharity.managerPhone}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={onLogoutCharity}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2]/80 text-xs font-semibold text-[#9A3412] hover:bg-[#FEF2F2] transition-colors self-start cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>تسجيل الخروج</span>
          </button>
        </div>

        <div className="pt-3 border-t border-[#CFE0D5] flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setDashTab("incoming")}
            className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              dashTab === "incoming"
                ? "bg-[#1B4332] text-[#FAF7F0]"
                : "bg-[#FAF7F0] border border-[#CFE0D5] text-[#33433A] hover:text-[#1B4332]"
            }`}
          >
            <ClipboardList className="w-4 h-4" aria-hidden="true" />
            <span>العروض والطلبات ({charityRequests.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setDashTab("needs")}
            className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              dashTab === "needs"
                ? "bg-[#1B4332] text-[#FAF7F0]"
                : "bg-[#FAF7F0] border border-[#CFE0D5] text-[#33433A] hover:text-[#1B4332]"
            }`}
          >
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
            <span>احتياجات الجمعية ({charityNeeds.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setDashTab("schedule")}
            className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              dashTab === "schedule"
                ? "bg-[#1B4332] text-[#FAF7F0]"
                : "bg-[#FAF7F0] border border-[#CFE0D5] text-[#33433A] hover:text-[#1B4332]"
            }`}
          >
            <CalendarClock className="w-4 h-4" aria-hidden="true" />
            <span>الجدولة والاستلام</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Charity Needs Management */}
      {dashTab === "needs" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Add Need Form */}
          <form
            onSubmit={handleCreateNeed}
            className="lg:col-span-5 rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 space-y-4"
            noValidate
          >
            <h3 className="text-lg font-bold text-[#1B4332]">إضافة احتياج جديد</h3>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#17221C]">
                نوع القطعة المطلوبة
              </label>
              <input
                type="text"
                value={needTitle}
                onChange={(e) => setNeedTitle(e.target.value)}
                placeholder="مثال: ثلاجات منزلية أو أسرّة أطفال"
                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#17221C]">التصنيف</label>
              <select
                value={needCategory}
                onChange={(e) => setNeedCategory(e.target.value as DonationCategory)}
                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
              >
                {DONATION_CATEGORY_LIST.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#17221C]">الكمية</label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={needQty}
                  onChange={(e) => setNeedQty(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm tabular-nums"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#17221C]">
                  درجة الأولوية
                </label>
                <select
                  value={needPriority}
                  onChange={(e) => setNeedPriority(e.target.value as NeedPriority)}
                  className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
                >
                  <option value="عالية">عالية</option>
                  <option value="متوسطة">متوسطة</option>
                  <option value="عادية">عادية</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#17221C]">ملاحظات</label>
              <textarea
                rows={3}
                value={needNotes}
                onChange={(e) => setNeedNotes(e.target.value)}
                placeholder="تفاصيل المقاسات أو الحالة المناسبة للأسر..."
                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            {needError && (
              <p className="text-xs font-medium text-[#9A3412]" role="alert">
                {needError}
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[44px] rounded-lg bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] cursor-pointer"
            >
              نشر الاحتياج في المعرض
            </button>
          </form>

          {/* Needs List */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#1B4332]">
              قائمة احتياجات الجمعية الحالية
            </h3>
            {charityNeeds.length === 0 ? (
              <p className="text-sm text-[#4A5B51] py-6 text-center">
                لا توجد احتياجات منشورة لهذه الجمعية حالياً.
              </p>
            ) : (
              <div className="divide-y divide-[#E7DEC9]">
                {charityNeeds.map((need) => (
                  <div key={need.id} className="py-4 first:pt-0 last:pb-0 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-[#64756B]">
                          {need.category} · أولوية {need.priority}
                        </p>
                        <h4 className="text-base font-bold text-[#1B4332]">{need.title}</h4>
                      </div>
                      <span className="text-xs font-bold tabular-nums text-[#1B4332]">
                        مؤمّن {need.fulfilledQuantity} / {need.quantity}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#4A5B51]">{need.notes}</p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateNeed(need.id, { quantity: need.quantity + 1 })
                        }
                        className="px-3 py-1.5 rounded-md border border-[#E7DEC9] text-xs text-[#1B4332] hover:bg-[#F3EDE0] cursor-pointer"
                      >
                        + زيادة الكمية
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateNeed(need.id, {
                            status: need.status === "مفتوح" ? "مكتمل" : "مفتوح",
                          })
                        }
                        className="px-3 py-1.5 rounded-md border border-[#CFE0D5] bg-[#E5EFE8] text-xs font-medium text-[#1B4332] cursor-pointer"
                      >
                        {need.status === "مفتوح" ? "تحديد كمكتمل" : "إعادة فتح الاحتياج"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Incoming Pledges + Available Offers */}
      {dashTab === "incoming" && (
        <div className="space-y-6">
          {/* Requests waiting for response */}
          <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#1B4332]">
              الطلبات والتبرعات الواردة للجمعية
            </h3>
            {charityRequests.length === 0 ? (
              <p className="text-sm text-[#4A5B51] py-4">
                لا توجد طلبات واردة حالياً؛ يمكنك اختيار عرض متاح أدناه لطلبه.
              </p>
            ) : (
              <div className="divide-y divide-[#E7DEC9]">
                {charityRequests.map((req) => (
                  <div key={req.id} className="py-4 first:pt-0 last:pb-0 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-1">
                        <p className="text-xs text-[#64756B]">
                          {req.type} · {req.city} · {req.district}
                        </p>
                        <h4 className="text-base font-bold text-[#1B4332]">{req.itemTitle}</h4>
                        <p className="text-sm text-[#33433A]">{req.itemDescription}</p>
                      </div>
                      <span className="text-xs font-semibold px-3 py-1 rounded-md bg-[#E5EFE8] text-[#1B4332]">
                        {req.status}
                      </span>
                    </div>

                    {req.contactRevealed && (
                      <p className="text-xs font-medium text-[#1B4332] flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#B38222]" aria-hidden="true" />
                        <span>
                          المتبرع: {req.donorName} ·{" "}
                          <span dir="ltr" className="tabular-nums">
                            {req.donorPhone}
                          </span>
                        </span>
                      </p>
                    )}

                    {req.charityResponseNote && (
                      <p className="text-xs text-[#4A5B51]">
                        ملاحظة: {req.charityResponseNote}
                      </p>
                    )}

                    {req.status === "قيد الانتظار" && (
                      <div className="space-y-3 pt-1">
                        <div className="flex flex-wrap gap-2.5">
                          <button
                            type="button"
                            onClick={() => onRespondRequest(req.id, { kind: "accept" })}
                            className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-xs font-semibold hover:bg-[#23533E] cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            <span>قبول وإظهار بيانات التواصل</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDecliningReqId(req.id)}
                            className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E7DEC9] text-xs font-medium text-[#9A3412] hover:bg-[#FEF2F2] cursor-pointer"
                          >
                            <XCircle className="w-4 h-4" aria-hidden="true" />
                            <span>الاعتذار مع توضيح السبب</span>
                          </button>
                        </div>

                        {decliningReqId === req.id && (
                          <div className="rounded-xl bg-[#F3EDE0] border border-[#E7DEC9] p-4 space-y-3">
                            <label className="block text-xs font-medium text-[#17221C]">
                              سبب الاعتذار للمتبرع
                            </label>
                            <input
                              type="text"
                              value={declineReason}
                              onChange={(e) => setDeclineReason(e.target.value)}
                              className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3 py-2 text-xs"
                            />
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  onRespondRequest(req.id, {
                                    kind: "decline",
                                    reason:
                                      declineReason.trim() || "نعتذر، لم يتم القبول حالياً",
                                  });
                                  setDecliningReqId(null);
                                }}
                                className="px-4 py-2 rounded-lg bg-[#9A3412] text-white text-xs font-semibold cursor-pointer"
                              >
                                تأكيد الاعتذار
                              </button>
                              <button
                                type="button"
                                onClick={() => setDecliningReqId(null)}
                                className="px-3 py-2 rounded-lg border border-[#E7DEC9] text-xs cursor-pointer"
                              >
                                إلغاء
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Available Offers in Gallery to Claim */}
          <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#1B4332]">
              عروض متبرعين متاحة للمطالعة والحجز
            </h3>
            {availableOffers.length === 0 ? (
              <p className="text-sm text-[#4A5B51]">
                لا توجد عروض منشورة غير محجوزة حالياً.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {availableOffers.map((offer) => (
                  <div
                    key={offer.id}
                    className="rounded-xl bg-[#F3EDE0]/65 border border-[#E7DEC9] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-xs text-[#64756B]">
                        {offer.category} · {offer.city} · {offer.district}
                      </p>
                      <h4 className="text-base font-bold text-[#1B4332]">{offer.title}</h4>
                      <p className="text-xs text-[#33433A]">{offer.conditionSummary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onClaimOffer(
                          offer.id,
                          activeCharity,
                          "تم حجز العرض من لوحة الجمعية وجارٍ تحديد موعد الاستلام."
                        )
                      }
                      className="self-start min-h-[38px] px-4 py-2 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-xs font-semibold hover:bg-[#23533E] cursor-pointer"
                    >
                      قبول وحجز العرض للجمعية
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Pickup Scheduling & Completion */}
      {dashTab === "schedule" && (
        <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 space-y-4">
          <h3 className="text-lg font-bold text-[#1B4332]">
            جدولة الاستلام وتأكيد الإغلاق
          </h3>
          {charityRequests.filter(
            (r) =>
              r.status === "مقبول" ||
              r.status === "مجدول للاستلام" ||
              r.status === "مكتمل"
          ).length === 0 ? (
            <p className="text-sm text-[#4A5B51] py-4">
              لا توجد طلبات مقبولة أو مجدولة حالياً. اقبل طلباً من تبويب «العروض والطلبات» لتنسيق الاستلام.
            </p>
          ) : (
            <div className="divide-y divide-[#E7DEC9]">
              {charityRequests
                .filter(
                  (r) =>
                    r.status === "مقبول" ||
                    r.status === "مجدول للاستلام" ||
                    r.status === "مكتمل"
                )
                .map((req) => (
                  <div key={req.id} className="py-4 first:pt-0 last:pb-0 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-1">
                        <p className="text-xs text-[#64756B]">
                          {req.city} · {req.district} · المتبرع: {req.donorName} (
                          <span dir="ltr" className="tabular-nums">
                            {req.donorPhone}
                          </span>
                          )
                        </p>
                        <h4 className="text-base font-bold text-[#1B4332]">{req.itemTitle}</h4>
                        {req.pickupDate && (
                          <p className="text-xs font-semibold text-[#B38222]">
                            الموعد المجدول: {req.pickupDate} · {req.pickupWindow}
                          </p>
                        )}
                      </div>

                      <span className="text-xs font-semibold px-3 py-1 rounded-md bg-[#E5EFE8] text-[#1B4332]">
                        {req.status}
                      </span>
                    </div>

                    {req.status === "مقبول" && (
                      <div className="space-y-3">
                        {schedulingReqId === req.id ? (
                          <div className="rounded-xl bg-[#F3EDE0] border border-[#E7DEC9] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                            <div className="space-y-1">
                              <label className="block text-xs font-medium">
                                تاريخ الاستلام
                              </label>
                              <input
                                type="date"
                                value={pickupDate}
                                onChange={(e) => setPickupDate(e.target.value)}
                                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3 py-2 text-xs"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="block text-xs font-medium">
                                الفترة الزمنية
                              </label>
                              <input
                                type="text"
                                value={pickupWindow}
                                onChange={(e) => setPickupWindow(e.target.value)}
                                className="w-full rounded-lg border border-[#E7DEC9] bg-white px-3 py-2 text-xs"
                              />
                            </div>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  onRespondRequest(req.id, {
                                    kind: "schedule",
                                    pickupDate,
                                    pickupWindow,
                                  });
                                  setSchedulingReqId(null);
                                }}
                                className="px-4 py-2 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-xs font-semibold cursor-pointer"
                              >
                                حفظ الموعد
                              </button>
                              <button
                                type="button"
                                onClick={() => setSchedulingReqId(null)}
                                className="px-3 py-2 rounded-lg border border-[#E7DEC9] text-xs cursor-pointer"
                              >
                                إلغاء
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSchedulingReqId(req.id)}
                            className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C8962E] text-[#112A1F] text-xs font-semibold hover:bg-[#D8AC4D] cursor-pointer"
                          >
                            <CalendarClock className="w-4 h-4" aria-hidden="true" />
                            <span>تحديد موعد الاستلام</span>
                          </button>
                        )}
                      </div>
                    )}

                    {(req.status === "مقبول" || req.status === "مجدول للاستلام") && (
                      <button
                        type="button"
                        onClick={() => onRespondRequest(req.id, { kind: "complete" })}
                        className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-xs font-semibold hover:bg-[#23533E] cursor-pointer"
                      >
                        <PackageCheck className="w-4 h-4" aria-hidden="true" />
                        <span>تأكيد إتمام الاستلام وإغلاق الطلب</span>
                      </button>
                    )}
                  </div>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
