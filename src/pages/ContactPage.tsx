import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { CONTACT_EMAIL } from "../config/siteConfig";
import { CONTACT_CHANNELS } from "../data/initiativeData";
import { PageTransition, RevealBlock } from "../components/MotionPrimitives";

export function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const [senderName, setSenderName] = useState("");
  const [senderRole, setSenderRole] = useState("متبرع");
  const [subject, setSubject] = useState("استفسار عام — مبادرة عطاء");
  const [messageBody, setMessageBody] = useState("");
  const [formError, setFormError] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      setCopiedEmail(false);
    }
  };

  const formatComposedEmailBody = () => {
    const cleanName = senderName.trim() || "غير محدد";
    return `الاسم: ${cleanName}\nالصفة: ${senderRole}\n\nنص الرسالة:\n${messageBody.trim()}`;
  };

  const handleSendViaEmail = (e: FormEvent) => {
    e.preventDefault();
    if (!messageBody.trim()) {
      setFormError("يرجى كتابة نص الرسالة قبل المتابعة.");
      return;
    }
    setFormError("");
    const encodedSubject = encodeURIComponent(subject.trim() || "رسالة عبر موقع مبادرة عطاء");
    const encodedBody = encodeURIComponent(formatComposedEmailBody());
    setSentNotice(true);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;
  };

  const handleCopyMessage = async () => {
    if (!messageBody.trim()) {
      setFormError("يرجى كتابة نص الرسالة أولاً لنسخها.");
      return;
    }
    setFormError("");
    try {
      const fullText = `إلى: ${CONTACT_EMAIL}\nالموضوع: ${subject}\n\n${formatComposedEmailBody()}`;
      await navigator.clipboard.writeText(fullText);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2600);
    } catch {
      setCopiedMessage(false);
    }
  };

  const handleSelectChannel = (audience: string, suggestedSubject: string) => {
    setSenderRole(audience);
    setSubject(suggestedSubject);
    const formEl = document.getElementById("contact-composer");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <PageTransition>
      {/* Header & Official Email Box */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold text-[#B38222]">التواصل الرسمي</p>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B4332]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              اتصل بفريق مبادرة «عطاء»
            </h1>
            <p className="text-base sm:text-lg text-[#33433A] leading-relaxed max-w-2xl">
              نرحب بجميع استفسارات المتبرعين، وطلبات انضمام الجمعيات الخيرية المسجلة، ومقترحات الشراكة والملاحظات الميدانية أثناء المرحلة التجريبية عبر البريد الإلكتروني الرسمي للمبادرة.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#1B4332] text-[#FAF7F0] p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#D8AC4D]">البريد الإلكتروني المعتمد</p>
              <p className="text-lg sm:text-2xl font-bold tracking-tight break-all sm:break-normal" dir="ltr">
                {CONTACT_EMAIL}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C8962E] text-[#112A1F] text-sm font-semibold hover:bg-[#D8AC4D] transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>مراسلة مباشرة</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#2D6A4F] bg-[#112A1F]/70 text-[#FAF7F0] text-sm font-medium hover:bg-[#23533E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-[#D8AC4D]" aria-hidden="true" />
                    <span>تم النسخ بنجاح</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>نسخ البريد الإلكتروني</span>
                  </>
                )}
              </button>
            </div>

            {copiedEmail && (
              <p
                className="text-xs text-[#D8AC4D] font-medium pt-1"
                role="status"
                aria-live="polite"
              >
                تم نسخ البريد الإلكتروني ({CONTACT_EMAIL}) إلى الحافظة.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Communication Channels */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <RevealBlock>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONTACT_CHANNELS.map((channel) => (
              <article
                key={channel.audience}
                className="rounded-xl bg-[#E5EFE8]/70 border border-[#CFE0D5] p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#B38222]">{channel.audience}</p>
                  <h2 className="text-lg font-bold text-[#1B4332]">{channel.title}</h2>
                  <p className="text-sm text-[#33433A] leading-relaxed">
                    {channel.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleSelectChannel(channel.audience, channel.suggestedSubject)
                  }
                  className="self-start text-sm font-semibold text-[#1B4332] hover:text-[#B38222] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  إعداد رسالة لهذا الغرض
                </button>
              </article>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* Email Composer Section */}
      <section id="contact-composer" className="bg-[#F3EDE0] border-t border-[#E7DEC9] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 sm:p-10 space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332]">
                  إرسال رسالة عبر البريد الإلكتروني
                </h2>
                <p className="text-sm sm:text-base text-[#4A5B51]">
                  املأ الحقول التالية وسيتم تجهيز رسالتك وفتحها مباشرة في تطبيق البريد لديك للإرسال إلى{" "}
                  <span className="font-semibold text-[#1B4332]" dir="ltr">
                    {CONTACT_EMAIL}
                  </span>
                  .
                </p>
              </div>

              <form onSubmit={handleSendViaEmail} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#17221C]"
                    >
                      الاسم أو اسم الجهة
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="مثال: خالد العتيبي / جمعية البر"
                      className="w-full rounded-lg border border-[#E7DEC9] bg-white px-4 py-2.5 text-sm text-[#17221C] placeholder:text-[#64756B] focus:border-[#1B4332] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-role"
                      className="block text-sm font-medium text-[#17221C]"
                    >
                      صفة التواصل
                    </label>
                    <select
                      id="contact-role"
                      value={senderRole}
                      onChange={(e) => setSenderRole(e.target.value)}
                      className="w-full rounded-lg border border-[#E7DEC9] bg-white px-4 py-2.5 text-sm text-[#17221C] focus:border-[#1B4332] focus:outline-none"
                    >
                      <option value="متبرع">متبرع / فرد</option>
                      <option value="المتبرعون والأفراد">المتبرعون والأفراد</option>
                      <option value="الجمعيات الخيرية">جمعية خيرية مسجلة</option>
                      <option value="الشركاء والداعمون">شريك لوجستي أو داعم</option>
                      <option value="استفسار عام">استفسار عام</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#17221C]"
                  >
                    موضوع الرسالة
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-lg border border-[#E7DEC9] bg-white px-4 py-2.5 text-sm text-[#17221C] focus:border-[#1B4332] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-body"
                    className="block text-sm font-medium text-[#17221C]"
                  >
                    نص الرسالة
                  </label>
                  <textarea
                    id="contact-body"
                    rows={5}
                    value={messageBody}
                    onChange={(e) => {
                      setMessageBody(e.target.value);
                      if (formError) setFormError("");
                      if (sentNotice) setSentNotice(false);
                    }}
                    placeholder="اكتب رسالتك أو استفسارك هنا..."
                    className="w-full rounded-lg border border-[#E7DEC9] bg-white px-4 py-3 text-sm text-[#17221C] placeholder:text-[#64756B] focus:border-[#1B4332] focus:outline-none"
                  />
                  {formError && (
                    <p className="text-xs font-medium text-[#9A3412]" role="alert">
                      {formError}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>فتح البريد وإرسال الرسالة</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#E7DEC9] bg-[#F3EDE0]/70 text-[#1B4332] text-sm font-medium hover:bg-[#F3EDE0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
                        <span>تم نسخ الرسالة</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>نسخ نص الرسالة</span>
                      </>
                    )}
                  </button>
                </div>

                {sentNotice && (
                  <p
                    className="text-xs sm:text-sm text-[#1B4332] bg-[#E5EFE8] border border-[#CFE0D5] rounded-lg px-4 py-3"
                    role="status"
                  >
                    تم فتح برنامج البريد الإلكتروني لإرسال رسالتك إلى{" "}
                    <span dir="ltr" className="font-semibold">
                      {CONTACT_EMAIL}
                    </span>
                    . في حال لم يُفتح تلقائياً، يمكنك استخدام زر «نسخ نص الرسالة» وإرسالها من بريدك مباشرة.
                  </p>
                )}
              </form>
            </div>
          </RevealBlock>
        </div>
      </section>
    </PageTransition>
  );
}
