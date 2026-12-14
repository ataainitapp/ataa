import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Eye,
  Flag,
  LogOut,
  PauseCircle,
  PlayCircle,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import type {
  CharityApprovalStatus,
  CharityNeed,
  CharityOrganization,
  DonationOffer,
  DonationRequest,
  OfferStatus,
  ReportItem,
} from "../../types/ataa";

interface AdminPortalViewProps {
  charities: CharityOrganization[];
  offers: DonationOffer[];
  needs: CharityNeed[];
  requests: DonationRequest[];
  reports: ReportItem[];
  onReviewCharity: (
    charityId: string,
    status: CharityApprovalStatus,
    adminNote?: string
  ) => void;
  onUpdateOfferStatus: (offerId: string, status: OfferStatus) => void;
  onResolveReport: (
    reportId: string,
    actionTaken: string,
    pauseTargetOffer?: boolean
  ) => void;
  onLogout: () => void;
}

export function AdminPortalView({
  charities,
  offers,
  needs,
  requests,
  reports,
  onReviewCharity,
  onUpdateOfferStatus,
  onResolveReport,
  onLogout,
}: AdminPortalViewProps) {
  const [adminTab, setAdminTab] = useState<"charities" | "monitor" | "reports">("charities");
  const [charityFilter, setCharityFilter] = useState<"all" | "pending">("all");
  const [noteInputByCharity, setNoteInputByCharity] = useState<Record<string, string>>({});
  const [monitorQuery, setMonitorQuery] = useState("");
  const [adminFeedback, setAdminFeedback] = useState<string | null>(null);

  const pendingCharitiesCount = charities.filter(
    (c) => c.status === "بانتظار مراجعة وتفعيل الإدارة"
  ).length;
  const openReportsCount = reports.filter((r) => r.status === "جديد").length;

  const filteredCharities =
    charityFilter === "pending"
      ? charities.filter((c) => c.status === "بانتظار مراجعة وتفعيل الإدارة")
      : charities;

  const handleCharityAction = (
    charity: CharityOrganization,
    nextStatus: CharityApprovalStatus,
    note?: string
  ) => {
    onReviewCharity(charity.id, nextStatus, note);
    if (nextStatus === "مفعّلة ومعتمدة") {
      setAdminFeedback(
        `تم تأكيد وتفعيل حساب «${charity.name}» بنجاح، ويمكن للجمعية الآن تسجيل الدخول واستخدام لوحتها.`
      );
    } else if (nextStatus === "مطلوب استكمال / تعليق") {
      setAdminFeedback(`تم تعليق / طلب استكمال بيانات «${charity.name}».`);
    } else {
      setAdminFeedback(`تم رفض طلب «${charity.name}».`);
    }
  };

  const filteredOffers = offers.filter((o) => {
    if (!monitorQuery.trim()) return true;
    const q = monitorQuery.trim();
    return o.title.includes(q) || o.city.includes(q) || o.donorName.includes(q);
  });

  return (
    <div className="space-y-6">
      {/* Admin Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-[#FAF7F0] border border-[#E7DEC9] p-4 space-y-1">
          <p className="text-xs text-[#64756B]">جمعيات بانتظار التفعيل</p>
          <p className="text-2xl font-bold text-[#B38222] tabular-nums">
            {pendingCharitiesCount}
          </p>
        </div>
        <div className="rounded-xl bg-[#FAF7F0] border border-[#E7DEC9] p-4 space-y-1">
          <p className="text-xs text-[#64756B]">إجمالي عروض التبرع</p>
          <p className="text-2xl font-bold text-[#1B4332] tabular-nums">{offers.length}</p>
        </div>
        <div className="rounded-xl bg-[#FAF7F0] border border-[#E7DEC9] p-4 space-y-1">
          <p className="text-xs text-[#64756B]">الاحتياجات والطلبات</p>
          <p className="text-2xl font-bold text-[#1B4332] tabular-nums">
            {needs.length} / {requests.length}
          </p>
        </div>
        <div className="rounded-xl bg-[#FAF7F0] border border-[#E7DEC9] p-4 space-y-1">
          <p className="text-xs text-[#64756B]">بلاغات جديدة للمراجعة</p>
          <p className="text-2xl font-bold text-[#9A3412] tabular-nums">
            {openReportsCount}
          </p>
        </div>
      </div>

      {/* Admin Workspace Tabs */}
      <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#1B4332] shrink-0" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-bold text-[#1B4332]">لوحة إشراف إدارة «عطاء»</h2>
              <p className="text-xs text-[#4A5B51]">
                اعتماد الجمعيات ومتابعة النشاط العام ومعالجة البلاغات لضمان الموثوقية.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="lg:hidden min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2]/60 text-xs font-semibold text-[#9A3412] hover:bg-[#FEF2F2] transition-colors shrink-0 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>خروج</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#F3EDE0] border border-[#E7DEC9]">
            <button
              type="button"
              onClick={() => setAdminTab("charities")}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium cursor-pointer ${
                adminTab === "charities"
                  ? "bg-[#1B4332] text-[#FAF7F0]"
                  : "text-[#33433A] hover:text-[#1B4332]"
              }`}
            >
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>الجمعيات ({charities.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setAdminTab("monitor")}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium cursor-pointer ${
                adminTab === "monitor"
                  ? "bg-[#1B4332] text-[#FAF7F0]"
                  : "text-[#33433A] hover:text-[#1B4332]"
              }`}
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              <span>متابعة العروض والطلبات</span>
            </button>
            <button
              type="button"
              onClick={() => setAdminTab("reports")}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium cursor-pointer ${
                adminTab === "reports"
                  ? "bg-[#1B4332] text-[#FAF7F0]"
                  : "text-[#33433A] hover:text-[#1B4332]"
              }`}
            >
              <Flag className="w-4 h-4" aria-hidden="true" />
              <span>البلاغات ({openReportsCount})</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="hidden lg:inline-flex min-h-[40px] items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2]/60 text-xs font-semibold text-[#9A3412] hover:bg-[#FEF2F2] transition-colors shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Charity Approvals */}
      {adminTab === "charities" && (
        <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h3 className="text-lg font-bold text-[#1B4332]">
                إدارة حسابات الجمعيات الخيرية والتفعيل
              </h3>
              <p className="text-xs text-[#4A5B51]">
                مراجعة بيانات الترخيص واسم المستخدم، وتأكيد وتفعيل الجمعية لتتمكن من دخول لوحتها وقبول العروض.
              </p>
            </div>
            <div className="inline-flex p-1 rounded-lg bg-[#F3EDE0] border border-[#E7DEC9]">
              <button
                type="button"
                onClick={() => setCharityFilter("all")}
                className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                  charityFilter === "all" ? "bg-[#1B4332] text-[#FAF7F0]" : "text-[#33433A]"
                }`}
              >
                الكل ({charities.length})
              </button>
              <button
                type="button"
                onClick={() => setCharityFilter("pending")}
                className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                  charityFilter === "pending"
                    ? "bg-[#1B4332] text-[#FAF7F0]"
                    : "text-[#33433A]"
                }`}
              >
                بانتظار التفعيل ({pendingCharitiesCount})
              </button>
            </div>
          </div>

          {adminFeedback && (
            <div
              role="status"
              className="rounded-xl bg-[#E5EFE8] border border-[#CFE0D5] px-4 py-3 text-xs sm:text-sm font-medium text-[#1B4332] flex items-center justify-between gap-3"
            >
              <span>{adminFeedback}</span>
              <button
                type="button"
                onClick={() => setAdminFeedback(null)}
                className="text-xs underline cursor-pointer"
              >
                إخفاء
              </button>
            </div>
          )}

          {filteredCharities.length === 0 ? (
            <p className="text-sm text-[#4A5B51] py-6 text-center">
              لا توجد حسابات جمعيات مطابقة للتصفية الحالية.
            </p>
          ) : (
            <div className="divide-y divide-[#E7DEC9]">
              {filteredCharities.map((charity) => (
                <div key={charity.id} className="py-5 first:pt-0 last:pb-0 space-y-3">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64756B]">
                        <span className="tabular-nums font-medium text-[#1B4332]">
                          ترخيص {charity.licenseNumber}
                        </span>
                        <span>·</span>
                        <span>{charity.city}</span>
                        <span>·</span>
                        <span>
                          اسم المستخدم:{" "}
                          <strong dir="ltr" className="text-[#17221C]">
                            @{charity.username}
                          </strong>
                        </span>
                        <span>·</span>
                        <span className="tabular-nums">{charity.createdAt}</span>
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-[#1B4332]">
                        {charity.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#33433A]">{charity.description}</p>
                      <p className="text-xs text-[#4A5B51]">
                        العنوان: {charity.address} · المسؤول: {charity.managerName} · الجوال:{" "}
                        <span dir="ltr" className="tabular-nums">
                          {charity.managerPhone}
                        </span>
                        {charity.managerEmail && charity.managerEmail !== "غير مضاف"
                          ? ` · البريد: ${charity.managerEmail}`
                          : ""}
                      </p>
                    </div>

                    <span
                      className={`self-start text-xs font-semibold px-3 py-1.5 rounded-md border shrink-0 ${
                        charity.status === "مفعّلة ومعتمدة"
                          ? "bg-[#E5EFE8] border-[#CFE0D5] text-[#1B4332]"
                          : charity.status === "بانتظار مراجعة وتفعيل الإدارة"
                            ? "bg-[#F7EEDB] border-[#E7DEC9] text-[#B38222]"
                            : "bg-[#FEF2F2] border-[#FECACA] text-[#9A3412]"
                      }`}
                    >
                      {charity.status}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-1">
                    <input
                      type="text"
                      value={noteInputByCharity[charity.id] ?? charity.adminNote ?? ""}
                      onChange={(e) =>
                        setNoteInputByCharity((prev) => ({
                          ...prev,
                          [charity.id]: e.target.value,
                        }))
                      }
                      placeholder="ملاحظة الإدارة للجمعية (عند التفعيل أو طلب الاستكمال أو الرفض)..."
                      className="flex-1 rounded-lg border border-[#E7DEC9] bg-white px-3 py-2 text-xs"
                    />
                    <div className="flex flex-wrap gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          handleCharityAction(
                            charity,
                            "مفعّلة ومعتمدة",
                            noteInputByCharity[charity.id]
                          )
                        }
                        className="min-h-[36px] inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-xs font-semibold hover:bg-[#23533E] cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>تأكيد وتفعيل الجمعية</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleCharityAction(
                            charity,
                            "مطلوب استكمال / تعليق",
                            noteInputByCharity[charity.id] ||
                              "يرجى استكمال بيانات الترخيص الساري للتحقق."
                          )
                        }
                        className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[#E7DEC9] bg-[#F7EEDB] text-[#B38222] text-xs font-semibold cursor-pointer"
                      >
                        طلب استكمال/تعليق
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleCharityAction(
                            charity,
                            "مرفوضة",
                            noteInputByCharity[charity.id] || "تعذر استيفاء متطلبات الاعتماد."
                          )
                        }
                        className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#FECACA] text-[#9A3412] text-xs font-semibold hover:bg-[#FEF2F2] cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>رفض</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Offers, Needs & Requests Monitor */}
      {adminTab === "monitor" && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-[#1B4332]">متابعة عروض التبرع</h3>
              <div className="relative w-full sm:w-72">
                <Search
                  className="w-4 h-4 text-[#64756B] absolute right-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={monitorQuery}
                  onChange={(e) => setMonitorQuery(e.target.value)}
                  placeholder="بحث بالعنوان، المدينة، المتبرع..."
                  className="w-full rounded-lg border border-[#E7DEC9] bg-white pr-9 pl-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#E7DEC9] text-[#64756B]">
                    <th className="py-2.5 pl-3 font-medium">العنوان</th>
                    <th className="py-2.5 px-3 font-medium">التصنيف</th>
                    <th className="py-2.5 px-3 font-medium">المدينة</th>
                    <th className="py-2.5 px-3 font-medium">المتبرع</th>
                    <th className="py-2.5 px-3 font-medium">الحالة</th>
                    <th className="py-2.5 pr-3 font-medium">إجراء</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7DEC9]">
                  {filteredOffers.map((offer) => (
                    <tr key={offer.id} className="hover:bg-[#F3EDE0]/50">
                      <td className="py-3 pl-3 font-semibold text-[#1B4332]">{offer.title}</td>
                      <td className="py-3 px-3 text-[#4A5B51]">{offer.category}</td>
                      <td className="py-3 px-3 text-[#4A5B51]">{offer.city}</td>
                      <td className="py-3 px-3 text-[#33433A]">
                        {offer.donorName}{" "}
                        <span className="text-xs text-[#64756B] tabular-nums" dir="ltr">
                          ({offer.donorPhone})
                        </span>
                      </td>
                      <td className="py-3 px-3 font-medium text-[#1B4332]">{offer.status}</td>
                      <td className="py-3 pr-3">
                        {offer.status === "موقوف" ? (
                          <button
                            type="button"
                            onClick={() => onUpdateOfferStatus(offer.id, "منشور")}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332] hover:underline cursor-pointer"
                          >
                            <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>إعادة نشر</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onUpdateOfferStatus(offer.id, "موقوف")}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A3412] hover:underline cursor-pointer"
                          >
                            <PauseCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>إيقاف مؤقت</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#1B4332]">
              سجل الطلبات الجارية والمكتملة ({requests.length})
            </h3>
            <div className="divide-y divide-[#E7DEC9]">
              {requests.map((req) => (
                <div
                  key={req.id}
                  className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#1B4332]">
                      {req.itemTitle} — <span className="text-[#4A5B51]">{req.type}</span>
                    </p>
                    <p className="text-xs text-[#64756B]">
                      {req.charityName} ↔ {req.donorName} ({req.city})
                    </p>
                  </div>
                  <span className="self-start sm:self-center text-xs font-semibold text-[#B38222]">
                    {req.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Reports & Content Moderation */}
      {adminTab === "reports" && (
        <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 space-y-4">
          <h3 className="text-lg font-bold text-[#1B4332]">البلاغات ومراجعة المحتوى</h3>
          {reports.length === 0 ? (
            <p className="text-sm text-[#4A5B51] py-6 text-center">
              لا توجد بلاغات مسجلة حالياً.
            </p>
          ) : (
            <div className="divide-y divide-[#E7DEC9]">
              {reports.map((rep) => (
                <div key={rep.id} className="py-4 first:pt-0 last:pb-0 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <p className="text-xs text-[#64756B]">
                        {rep.targetType} · المبلّغ: {rep.reporterRole} ·{" "}
                        <span className="tabular-nums">{rep.createdAt}</span>
                      </p>
                      <h4 className="text-base font-bold text-[#1B4332]">{rep.targetTitle}</h4>
                      <p className="text-xs font-semibold text-[#9A3412]">السبب: {rep.reason}</p>
                      <p className="text-sm text-[#33433A]">{rep.details}</p>
                      {rep.actionTaken && (
                        <p className="text-xs font-medium text-[#1B4332]">
                          الإجراء المتخذ: {rep.actionTaken}
                        </p>
                      )}
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-md ${
                        rep.status === "جديد"
                          ? "bg-[#FEF2F2] text-[#9A3412]"
                          : "bg-[#E5EFE8] text-[#1B4332]"
                      }`}
                    >
                      {rep.status}
                    </span>
                  </div>

                  {rep.status === "جديد" && (
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {rep.targetType === "عرض تبرع" && (
                        <button
                          type="button"
                          onClick={() =>
                            onResolveReport(
                              rep.id,
                              "تم إيقاف العرض المخالف وإغلاق البلاغ",
                              true
                            )
                          }
                          className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[#9A3412] text-white text-xs font-semibold hover:bg-[#7C2D12] cursor-pointer"
                        >
                          إيقاف الإعلان وإغلاق البلاغ
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          onResolveReport(rep.id, "تمت المراجعة والمحتوى مطابق للضوابط", false)
                        }
                        className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-xs font-semibold hover:bg-[#23533E] cursor-pointer"
                      >
                        اعتماد سلامة المحتوى وإغلاق البلاغ
                      </button>
                    </div>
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
