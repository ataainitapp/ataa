import { useCallback, useEffect, useState } from "react";
import { INITIATIVE_ASSETS } from "../config/siteConfig";
import {
  getStoredCharitySessionId,
  normalizeCharityUsername,
  setStoredCharitySessionId,
  verifyCharityPassword,
} from "../utils/passwordHash";
import type {
  AtaaPlatformState,
  CharityApprovalStatus,
  CharityNeed,
  CharityOrganization,
  DonationOffer,
  DonationRequest,
  DonorSession,
  OfferStatus,
  ReportItem,
} from "../types/ataa";

const STORAGE_KEY = "ataa_platform_state_v1";

function createInitialSeedState(): AtaaPlatformState {
  return {
    donorSession: null,
    activeCharityId: null,
    charities: [
      {
        id: "ch-sanad",
        name: "جمعية سند الخيرية للتأثيث الأسري",
        licenseNumber: "TR-41028",
        city: "الرياض",
        address: "حي الملقا، طريق أنس بن مالك، مبنى 14",
        managerName: "عبدالله بن سعد القحطاني",
        managerPhone: "0554128890",
        managerEmail: "care@sanad-demo.org",
        username: "sanad_charity",
        passwordHash:
          "908961918ee95044fbc49251817b33e3ea246fa2e35e777603b5c47a75fa1c03",
        description:
          "جمعية مسجلة تعنى بتجهيز منازل الأسر المستفيدة بالأثاث والأجهزة الأساسية.",
        status: "مفعّلة ومعتمدة",
        createdAt: "2026-11-18",
      },
      {
        id: "ch-takaful",
        name: "جمعية تكافل الأهلية",
        licenseNumber: "TR-38914",
        city: "جدة",
        address: "حي الروضة، شارع الأمير سلطان، مكتب 7",
        managerName: "نورة الغامدي",
        managerPhone: "0507742211",
        managerEmail: "info@takaful-demo.org",
        username: "takaful_charity",
        passwordHash:
          "7101a4746b138110f8faf8b4d5515c60eb9579c0724a879fa2d65cd539dbf924",
        description:
          "جمعية خيرية لدعم الأسر المتعففة وتنسيق التبرعات العينية في منطقة مكة.",
        status: "مفعّلة ومعتمدة",
        createdAt: "2026-11-22",
      },
      {
        id: "ch-emar",
        name: "جمعية إعمار الخير",
        licenseNumber: "TR-52109",
        city: "الدمام",
        address: "حي الشاطئ، شارع الخليج، مبنى 22",
        managerName: "فهد الدوسري",
        managerPhone: "0563319904",
        managerEmail: "contact@emar-demo.org",
        username: "emar_charity",
        passwordHash:
          "adea64f53b70cc4a2b67413eadee271917b5fa8b65f0058df138a8a1b44fb451",
        description:
          "جمعية ناشئة تسعى لاستقبال التبرعات العينية من الأثاث والأجهزة في المنطقة الشرقية.",
        status: "بانتظار مراجعة وتفعيل الإدارة",
        createdAt: "2026-12-10",
      },
    ],
    offers: [
      {
        id: "off-101",
        title: "طقم كنب صالة خشبي متين (7 مقاعد)",
        category: "أثاث غرف المعيشة",
        city: "الرياض",
        district: "حي الياسمين",
        conditionSummary: "ممتازة — استخدام خفيف ونظيف جداً",
        dimensions: "كنبة ثلاثية 220 سم + كنبة ثنائية 160 سم + كرسيان",
        honestNotes: "خدش بسيط غير ظاهر في أسفل إحدى الأرجل الخشبية، القماش سليم وخالٍ من البقع.",
        photos: [INITIATIVE_ASSETS.heroLiving],
        donorName: "خالد العتيبي",
        donorPhone: "0501234567",
        preferredTime: "مساءً من 4 إلى 9 م",
        status: "منشور",
        createdAt: "2026-12-11",
      },
      {
        id: "off-102",
        title: "غلاية ومحضر قهوة وأجهزة مطبخ صغيرة",
        category: "أدوات ومستلزمات منزلية",
        city: "الرياض",
        district: "حي النرجس",
        conditionSummary: "جيدة جداً — تعمل بكفاءة ومغلفة بعناية",
        dimensions: "حجم قياسي مناسب للمطبخ المنزلي",
        honestNotes: "الخلاط مستعمل مدة 6 أشهر بدون أي أعطال، والكرتون الأصلي غير متوفر.",
        photos: [INITIATIVE_ASSETS.handoverCare],
        donorName: "سلمان الحربي",
        donorPhone: "0558891122",
        preferredTime: "صباحاً أو بعد العصر",
        status: "منشور",
        createdAt: "2026-12-12",
      },
      {
        id: "off-103",
        title: "ثلاجة منزلية بابين 18 قدم",
        category: "أجهزة كهربائية منزلية",
        city: "جدة",
        district: "حي السلامة",
        conditionSummary: "جيدة — التبريد والتجميد ممتازان",
        dimensions: "الارتفاع 172 سم × العرض 75 سم",
        honestNotes: "توجد علامة بسيطة على الباب الخارجي من النقل السابق، الأرفف كاملة وسليمة.",
        photos: [],
        donorName: "أم فيصل الشهري",
        donorPhone: "0543219876",
        preferredTime: "نهاية الأسبوع عصراً",
        status: "مجدول للاستلام",
        claimedByCharityId: "ch-takaful",
        claimedByCharityName: "جمعية تكافل الأهلية",
        pickupSchedule: "الخميس 2026-12-17 · 4:30 مساءً",
        createdAt: "2026-12-08",
      },
      {
        id: "off-104",
        title: "سرير مزدوج مع خزانة ملابس 4 أبواب",
        category: "أثاث غرف النوم",
        city: "الدمام",
        district: "حي الفيصلية",
        conditionSummary: "جيدة — الخشب متماسك ومفصلات الخزانة سليمة",
        dimensions: "السرير 180×200 سم · الخزانة عرض 200 سم",
        honestNotes: "يحتاج فك وتركيب عند النقل، والمرتبة غير مشمولة حفاظاً على النظافة.",
        photos: [],
        donorName: "ماجد الزهراني",
        donorPhone: "0536674410",
        preferredTime: "بعد صلاة المغرب",
        status: "بانتظار القبول",
        claimedByCharityId: "ch-sanad",
        claimedByCharityName: "جمعية سند الخيرية للتأثيث الأسري",
        createdAt: "2026-12-13",
      },
      {
        id: "off-105",
        title: "مكتب دراسة وعمل خشبي مع كرسي مريح",
        category: "أثاث مكتبي قابل للاستخدام",
        city: "الرياض",
        district: "حي الصحافة",
        conditionSummary: "ممتازة — جاهز للاستخدام المباشر",
        dimensions: "140 × 70 سم",
        honestNotes: "العجلات في الكرسي تتحرك بسلاسة ولا توجد عيوب تذكر.",
        photos: [],
        donorName: "خالد العتيبي",
        donorPhone: "0501234567",
        preferredTime: "أي يوم بعد 5 م",
        status: "منشور",
        createdAt: "2026-12-13",
      },
    ],
    needs: [
      {
        id: "need-201",
        charityId: "ch-sanad",
        charityName: "جمعية سند الخيرية للتأثيث الأسري",
        city: "الرياض",
        title: "غسالات ملابس أوتوماتيك أو حوضين",
        category: "أجهزة كهربائية منزلية",
        quantity: 6,
        fulfilledQuantity: 2,
        priority: "عالية",
        notes: "لأسر مسجلة انتقلت حديثاً إلى وحدات سكنية، يُشترط سلامة التشغيل.",
        status: "مفتوح",
        createdAt: "2026-12-05",
      },
      {
        id: "need-202",
        charityId: "ch-sanad",
        charityName: "جمعية سند الخيرية للتأثيث الأسري",
        city: "الرياض",
        title: "مكاتب دراسية للطلبة وكراسي",
        category: "أثاث مكتبي قابل للاستخدام",
        quantity: 10,
        fulfilledQuantity: 4,
        priority: "متوسطة",
        notes: "مناسبة لطلبة المراحل المتوسطة والثانوية، بحالة نظيفة ومستقرة.",
        status: "مفتوح",
        createdAt: "2026-12-09",
      },
      {
        id: "need-203",
        charityId: "ch-takaful",
        charityName: "جمعية تكافل الأهلية",
        city: "جدة",
        title: "أسرّة أطفال وخزائن غرف نوم",
        category: "أثاث غرف النوم",
        quantity: 8,
        fulfilledQuantity: 3,
        priority: "عالية",
        notes: "مطلوب أسرّة فردية متينة للأسر التي لديها أطفال في سن المدرسة.",
        status: "مفتوح",
        createdAt: "2026-12-07",
      },
      {
        id: "need-204",
        charityId: "ch-takaful",
        charityName: "جمعية تكافل الأهلية",
        city: "جدة",
        title: "أطقم جلوس وطاولات طعام عائلية",
        category: "أثاث غرف المعيشة",
        quantity: 4,
        fulfilledQuantity: 1,
        priority: "عادية",
        notes: "يفضل الأحجام المتوسطة التي تناسب الشقق السكنية.",
        status: "مفتوح",
        createdAt: "2026-12-10",
      },
    ],
    requests: [
      {
        id: "req-301",
        type: "طلب جمعية لعرض",
        offerId: "off-103",
        charityId: "ch-takaful",
        charityName: "جمعية تكافل الأهلية",
        donorName: "أم فيصل الشهري",
        donorPhone: "0543219876",
        city: "جدة",
        district: "حي السلامة",
        itemTitle: "ثلاجة منزلية بابين 18 قدم",
        itemDescription: "حجز العرض لتسليمه لأسرة مستفيدة في حي الصفا.",
        status: "مجدول للاستلام",
        pickupDate: "2026-12-17",
        pickupWindow: "4:30 - 6:00 مساءً",
        charityResponseNote: "تمت جدولة سيارة الجمعية للاستلام في الموعد المحدد.",
        contactRevealed: true,
        createdAt: "2026-12-09",
      },
      {
        id: "req-302",
        type: "تبرع فرد لاحتياج",
        needId: "need-201",
        charityId: "ch-sanad",
        charityName: "جمعية سند الخيرية للتأثيث الأسري",
        donorName: "خالد العتيبي",
        donorPhone: "0501234567",
        city: "الرياض",
        district: "حي الياسمين",
        itemTitle: "غسالة ملابس حوضين 10 كجم",
        itemDescription: "تعمل بحالة جيدة جداً وجاهزة للتسليم من الدور الأرضي.",
        status: "قيد الانتظار",
        contactRevealed: false,
        createdAt: "2026-12-13",
      },
    ],
    reports: [
      {
        id: "rep-401",
        targetType: "عرض تبرع",
        targetId: "off-104",
        targetTitle: "سرير مزدوج مع خزانة ملابس 4 أبواب",
        reporterRole: "زائر للمعرض",
        reason: "طلب توضيح إضافي",
        details: "يفضل إضافة صورة توضح حالة الخزانة من الداخل قبل اعتماد النقل.",
        status: "جديد",
        createdAt: "2026-12-13",
      },
    ],
  };
}

function normalizeLegacyCharityStatus(status: string): CharityApprovalStatus {
  if (status === "معتمدة" || status === "مفعّلة ومعتمدة") {
    return "مفعّلة ومعتمدة";
  }
  if (status === "مطلوب استكمال" || status === "مطلوب استكمال / تعليق") {
    return "مطلوب استكمال / تعليق";
  }
  if (status === "مرفوضة") {
    return "مرفوضة";
  }
  return "بانتظار مراجعة وتفعيل الإدارة";
}

function loadInitialState(): AtaaPlatformState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const seed = createInitialSeedState();
    const sessionCharityId = getStoredCharitySessionId();
    if (!raw) {
      return {
        ...seed,
        activeCharityId:
          sessionCharityId && seed.charities.some((c) => c.id === sessionCharityId)
            ? sessionCharityId
            : null,
      };
    }

    const parsed = JSON.parse(raw) as Partial<AtaaPlatformState>;
    const rawCharities = Array.isArray(parsed.charities) ? parsed.charities : seed.charities;
    const migratedCharities: CharityOrganization[] = rawCharities.map((c) => {
      const seedMatch = seed.charities.find((s) => s.id === c.id);
      return {
        ...c,
        username: c.username || seedMatch?.username || `charity_${c.id}`,
        passwordHash: c.passwordHash || seedMatch?.passwordHash || "",
        status: normalizeLegacyCharityStatus(String(c.status)),
      };
    });

    const validActiveId =
      sessionCharityId && migratedCharities.some((c) => c.id === sessionCharityId)
        ? sessionCharityId
        : null;

    return {
      offers: Array.isArray(parsed.offers) ? parsed.offers : seed.offers,
      charities: migratedCharities,
      needs: Array.isArray(parsed.needs) ? parsed.needs : seed.needs,
      requests: Array.isArray(parsed.requests) ? parsed.requests : seed.requests,
      reports: Array.isArray(parsed.reports) ? parsed.reports : seed.reports,
      donorSession: parsed.donorSession ?? null,
      activeCharityId: validActiveId,
    };
  } catch {
    return createInitialSeedState();
  }
}

export function useAtaaStore() {
  const [state, setState] = useState<AtaaPlatformState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors safely
    }
  }, [state]);

  const resetDemoData = useCallback(() => {
    setStoredCharitySessionId(null);
    const fresh = createInitialSeedState();
    setState(fresh);
  }, []);

  // Donor Auth
  const loginDonor = useCallback((session: DonorSession) => {
    setState((prev) => ({ ...prev, donorSession: session }));
  }, []);

  const logoutDonor = useCallback(() => {
    setState((prev) => ({ ...prev, donorSession: null }));
  }, []);

  // Add Donor Offer
  const addOffer = useCallback(
    (payload: Omit<DonationOffer, "id" | "status" | "createdAt">) => {
      const newOffer: DonationOffer = {
        ...payload,
        id: `off-${Date.now().toString().slice(-5)}`,
        status: "منشور",
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        offers: [newOffer, ...prev.offers],
      }));
      return newOffer;
    },
    []
  );

  // Charity Registration & Authenticated Login / Logout
  const registerCharity = useCallback(
    (
      payload: Omit<CharityOrganization, "id" | "status" | "createdAt">
    ): CharityOrganization => {
      const created: CharityOrganization = {
        ...payload,
        username: normalizeCharityUsername(payload.username),
        id: `ch-${Date.now().toString().slice(-5)}`,
        status: "بانتظار مراجعة وتفعيل الإدارة",
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setStoredCharitySessionId(null);
      setState((prev) => ({
        ...prev,
        charities: [created, ...prev.charities],
        activeCharityId: null,
      }));
      return created;
    },
    []
  );

  const loginCharity = useCallback(
    async (
      username: string,
      password: string
    ): Promise<
      { ok: true; charity: CharityOrganization } | { ok: false; message: string }
    > => {
      const cleanUser = normalizeCharityUsername(username);
      const matched = state.charities.find(
        (c) => normalizeCharityUsername(c.username) === cleanUser
      );
      if (!matched || !matched.passwordHash) {
        return {
          ok: false,
          message: "اسم المستخدم أو كلمة المرور غير صحيحة. يرجى التحقق والمحاولة مجدداً.",
        };
      }

      const valid = await verifyCharityPassword(cleanUser, password, matched.passwordHash);
      if (!valid) {
        return {
          ok: false,
          message: "اسم المستخدم أو كلمة المرور غير صحيحة. يرجى التحقق والمحاولة مجدداً.",
        };
      }

      setStoredCharitySessionId(matched.id);
      setState((prev) => ({ ...prev, activeCharityId: matched.id }));
      return { ok: true, charity: matched };
    },
    [state.charities]
  );

  const logoutCharity = useCallback(() => {
    setStoredCharitySessionId(null);
    setState((prev) => ({ ...prev, activeCharityId: null }));
  }, []);

  // Charity Needs Management (only allowed when charity is activated)
  const addCharityNeed = useCallback(
    (
      payload: Omit<CharityNeed, "id" | "fulfilledQuantity" | "status" | "createdAt">
    ) => {
      const need: CharityNeed = {
        ...payload,
        id: `need-${Date.now().toString().slice(-5)}`,
        fulfilledQuantity: 0,
        status: "مفتوح",
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => {
        const owner = prev.charities.find((c) => c.id === payload.charityId);
        if (!owner || owner.status !== "مفعّلة ومعتمدة") return prev;
        return {
          ...prev,
          needs: [need, ...prev.needs],
        };
      });
      return need;
    },
    []
  );

  const updateCharityNeed = useCallback(
    (
      needId: string,
      updates: Partial<Pick<CharityNeed, "quantity" | "priority" | "notes" | "status">>
    ) => {
      setState((prev) => {
        const targetNeed = prev.needs.find((n) => n.id === needId);
        if (!targetNeed) return prev;
        const owner = prev.charities.find((c) => c.id === targetNeed.charityId);
        if (!owner || owner.status !== "مفعّلة ومعتمدة") return prev;
        return {
          ...prev,
          needs: prev.needs.map((n) => (n.id === needId ? { ...n, ...updates } : n)),
        };
      });
    },
    []
  );

  // Requests: Charity claims Offer (only allowed when charity is activated)
  const claimOfferAsCharity = useCallback(
    (offerId: string, charity: CharityOrganization, note: string) => {
      setState((prev) => {
        const currentCharity = prev.charities.find((c) => c.id === charity.id);
        if (!currentCharity || currentCharity.status !== "مفعّلة ومعتمدة") {
          return prev;
        }
        const targetOffer = prev.offers.find((o) => o.id === offerId);
        if (!targetOffer || targetOffer.status !== "منشور") return prev;

        const newReq: DonationRequest = {
          id: `req-${Date.now().toString().slice(-5)}`,
          type: "طلب جمعية لعرض",
          offerId,
          charityId: currentCharity.id,
          charityName: currentCharity.name,
          donorName: targetOffer.donorName,
          donorPhone: targetOffer.donorPhone,
          city: targetOffer.city,
          district: targetOffer.district,
          itemTitle: targetOffer.title,
          itemDescription: note || "طلب استلام العرض لصالح أسرة مستفيدة.",
          status: "مقبول",
          charityResponseNote: note || "تم قبول العرض، سيتم التنسيق معكم لجدولة الاستلام.",
          contactRevealed: true,
          createdAt: new Date().toISOString().slice(0, 10),
        };

        return {
          ...prev,
          offers: prev.offers.map((o) =>
            o.id === offerId
              ? {
                  ...o,
                  status: "بانتظار القبول",
                  claimedByCharityId: currentCharity.id,
                  claimedByCharityName: currentCharity.name,
                }
              : o
          ),
          requests: [newReq, ...prev.requests],
        };
      });
    },
    []
  );

  const pledgeToCharityNeed = useCallback(
    (payload: {
      need: CharityNeed;
      donorName: string;
      donorPhone: string;
      district: string;
      itemDescription: string;
    }) => {
      const newReq: DonationRequest = {
        id: `req-${Date.now().toString().slice(-5)}`,
        type: "تبرع فرد لاحتياج",
        needId: payload.need.id,
        charityId: payload.need.charityId,
        charityName: payload.need.charityName,
        donorName: payload.donorName,
        donorPhone: payload.donorPhone,
        city: payload.need.city,
        district: payload.district,
        itemTitle: payload.need.title,
        itemDescription: payload.itemDescription,
        status: "قيد الانتظار",
        contactRevealed: false,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        requests: [newReq, ...prev.requests],
      }));
      return newReq;
    },
    []
  );

  // Charity responds to request (Accept / Decline / Schedule / Complete)
  const respondToRequest = useCallback(
    (
      requestId: string,
      action:
        | { kind: "accept"; note?: string }
        | { kind: "decline"; reason: string }
        | { kind: "schedule"; pickupDate: string; pickupWindow: string }
        | { kind: "complete" }
    ) => {
      setState((prev) => {
        const targetReq = prev.requests.find((r) => r.id === requestId);
        if (!targetReq) return prev;
        const owner = prev.charities.find((c) => c.id === targetReq.charityId);
        if (!owner || owner.status !== "مفعّلة ومعتمدة") return prev;

        const nextRequests = prev.requests.map((r) => {
          if (r.id !== requestId) return r;
          if (action.kind === "accept") {
            return {
              ...r,
              status: "مقبول" as const,
              contactRevealed: true,
              charityResponseNote:
                action.note || "تم قبول التبرع وإظهار بيانات التواصل لتنسيق الاستلام.",
            };
          }
          if (action.kind === "decline") {
            return {
              ...r,
              status: "معتذر عنه" as const,
              contactRevealed: false,
              charityResponseNote: action.reason,
            };
          }
          if (action.kind === "schedule") {
            return {
              ...r,
              status: "مجدول للاستلام" as const,
              contactRevealed: true,
              pickupDate: action.pickupDate,
              pickupWindow: action.pickupWindow,
              charityResponseNote: `موعد الاستلام: ${action.pickupDate} (${action.pickupWindow})`,
            };
          }
          return {
            ...r,
            status: "مكتمل" as const,
            contactRevealed: true,
            charityResponseNote: "تم تأكيد الاستلام وإغلاق الطلب وتوثيقه بنجاح.",
          };
        });

        let nextOffers = prev.offers;
        if (targetReq.offerId) {
          nextOffers = prev.offers.map((o) => {
            if (o.id !== targetReq.offerId) return o;
            if (action.kind === "decline") {
              return {
                ...o,
                status: "منشور",
                claimedByCharityId: undefined,
                claimedByCharityName: undefined,
                pickupSchedule: undefined,
              };
            }
            if (action.kind === "schedule") {
              return {
                ...o,
                status: "مجدول للاستلام",
                pickupSchedule: `${action.pickupDate} · ${action.pickupWindow}`,
              };
            }
            if (action.kind === "complete") {
              return {
                ...o,
                status: "مكتمل ومغلق",
              };
            }
            return o;
          });
        }

        let nextNeeds = prev.needs;
        if (action.kind === "complete" && targetReq.needId) {
          nextNeeds = prev.needs.map((n) => {
            if (n.id !== targetReq.needId) return n;
            const nextFulfilled = Math.min(n.quantity, n.fulfilledQuantity + 1);
            return {
              ...n,
              fulfilledQuantity: nextFulfilled,
              status: nextFulfilled >= n.quantity ? "مكتمل" : "مفتوح",
            };
          });
        }

        return {
          ...prev,
          requests: nextRequests,
          offers: nextOffers,
          needs: nextNeeds,
        };
      });
    },
    []
  );

  // Admin: Charity review
  const reviewCharity = useCallback(
    (charityId: string, status: CharityApprovalStatus, adminNote?: string) => {
      setState((prev) => ({
        ...prev,
        charities: prev.charities.map((c) =>
          c.id === charityId ? { ...c, status, adminNote } : c
        ),
      }));
    },
    []
  );

  // Admin: Offer moderation
  const updateOfferStatus = useCallback((offerId: string, status: OfferStatus) => {
    setState((prev) => ({
      ...prev,
      offers: prev.offers.map((o) => (o.id === offerId ? { ...o, status } : o)),
    }));
  }, []);

  // Reports
  const addReport = useCallback(
    (payload: Omit<ReportItem, "id" | "status" | "createdAt">) => {
      const report: ReportItem = {
        ...payload,
        id: `rep-${Date.now().toString().slice(-5)}`,
        status: "جديد",
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        reports: [report, ...prev.reports],
      }));
      return report;
    },
    []
  );

  const resolveReport = useCallback(
    (reportId: string, actionTaken: string, pauseTargetOffer?: boolean) => {
      setState((prev) => {
        const targetReport = prev.reports.find((r) => r.id === reportId);
        return {
          ...prev,
          reports: prev.reports.map((r) =>
            r.id === reportId
              ? { ...r, status: "تمت المعالجة", actionTaken }
              : r
          ),
          offers:
            pauseTargetOffer && targetReport?.targetType === "عرض تبرع"
              ? prev.offers.map((o) =>
                  o.id === targetReport.targetId ? { ...o, status: "موقوف" } : o
                )
              : prev.offers,
        };
      });
    },
    []
  );

  return {
    state,
    resetDemoData,
    loginDonor,
    logoutDonor,
    addOffer,
    registerCharity,
    loginCharity,
    logoutCharity,
    addCharityNeed,
    updateCharityNeed,
    claimOfferAsCharity,
    pledgeToCharityNeed,
    respondToRequest,
    reviewCharity,
    updateOfferStatus,
    addReport,
    resolveReport,
  };
}
