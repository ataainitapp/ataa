import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Lock, ShieldCheck, User } from "lucide-react";
import { verifyAdminCredentials } from "../../utils/adminAuth";

interface AdminLoginCardProps {
  onSuccess: () => void;
}

export function AdminLoginCard({ onSuccess }: AdminLoginCardProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setErrorMsg("يرجى إدخال اسم المستخدم وكلمة المرور.");
      return;
    }

    setErrorMsg("");
    setIsVerifying(true);
    try {
      const valid = await verifyAdminCredentials(username, password);
      if (valid) {
        setPassword("");
        onSuccess();
      } else {
        setErrorMsg("اسم المستخدم أو كلمة المرور غير صحيحة. يرجى التحقق والمحاولة مجدداً.");
      }
    } catch {
      setErrorMsg("تعذر التحقق من بيانات الدخول، يرجى المحاولة مرة أخرى.");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-4 sm:py-8">
      <div className="rounded-2xl bg-[#FAF7F0] border border-[#E7DEC9] p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-3 text-center">
          <div className="w-12 h-12 mx-auto rounded-xl bg-[#1B4332] text-[#D8AC4D] flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#B38222]">بوابة الإشراف والمتابعة</p>
            <h2
              className="text-2xl font-bold text-[#1B4332]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              تسجيل دخول إدارة «عطاء»
            </h2>
            <p className="text-xs sm:text-sm text-[#4A5B51] leading-relaxed">
              هذه اللوحة مخصصة لفريق إشراف المبادرة لمراجعة اعتماد الجمعيات ومتابعة البلاغات.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <label
              htmlFor="admin-username"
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
                id="admin-username"
                type="text"
                autoComplete="username"
                dir="ltr"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (errorMsg) setErrorMsg("");
                }}
                placeholder="ataa_admin"
                className="w-full rounded-lg border border-[#E7DEC9] bg-white pr-10 pl-4 py-3 text-sm text-right text-[#17221C] placeholder:text-[#64756B]/60 focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-password"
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
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                dir="ltr"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg("");
                }}
                placeholder="••••••••••••"
                className="w-full rounded-lg border border-[#E7DEC9] bg-white pr-10 pl-11 py-3 text-sm text-right text-[#17221C] placeholder:text-[#64756B]/60 focus:border-[#1B4332] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[#64756B] hover:text-[#1B4332] hover:bg-[#F3EDE0] transition-colors cursor-pointer"
                aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-lg bg-[#FEF2F2] border border-[#FECACA] px-4 py-2.5 text-xs font-medium text-[#9A3412]"
            >
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={isVerifying}
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B4332] text-[#FAF7F0] text-sm font-semibold hover:bg-[#23533E] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {isVerifying ? "جارٍ التحقق..." : "تسجيل الدخول للوحة الإدارة"}
          </button>
        </form>

        <p className="pt-4 border-t border-[#E7DEC9] text-[11px] sm:text-xs text-[#64756B] text-center leading-relaxed">
          تنويه: يتم التحقق من التجزئة المشفرة محلياً في المتصفح لبيئة العرض التفاعلي.
        </p>
      </div>
    </div>
  );
}
