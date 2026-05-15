import { Facebook } from "lucide-react";
import { useLocation } from "react-router-dom";
import loginVisual from "../../img/Gemini_Generated_Image_da896kda896kda89.png";
import registerVisual from "../../img/Gemini_Generated_Image_jzp2fljzp2fljzp2.png";
import { LoginForm } from "../../features/auth/components/LoginForm";
import { RegisterForm } from "../../features/auth/components/RegisterForm";
import {
  AuthSwitcherProvider,
  AuthSwitcher,
  AuthLink,
} from "../../features/auth/components/AuthSwitcher";
import { useAuthSwitcher } from "../../features/auth/components/authSwitcher.context";

const AuthContent = () => {
  const { mode } = useAuthSwitcher();
  const location = useLocation();
  const notice = (location.state as { notice?: string } | null)?.notice;
  const isLogin = mode === "login";

  const showcaseImage = isLogin ? loginVisual : registerVisual;

  return (
    <div className="min-h-screen mt-20 bg-[#f4f2ef] p-3 md:p-6">
      <div
        className={`mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-7xl overflow-hidden border border-[#d8d3cb] bg-[#f6f4f1] shadow-[0_20px_60px_rgba(20,26,37,0.14)] md:min-h-[calc(100vh-3rem)] ${isLogin ? "md:flex-row" : "md:flex-row-reverse"}`}
      >
        <section className="relative min-h-80 flex-1 md:min-h-full">
          <img
            src={showcaseImage}
            alt="Luxury interior"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#0f1219]/78 via-[#0f1219]/42 to-transparent" />

          <div className="absolute inset-x-8 bottom-10 text-[#f4eee3] md:inset-x-14 md:bottom-14">
            <p className="mb-3 inline-flex rounded-full border border-[#c8a96b]/60 bg-[#6c5428]/35 px-3 py-1 text-[11px] tracking-[0.24em] text-[#e7d3ad] uppercase">
              {isLogin ? "Global Collection" : "Royal Reserve"}
            </p>
            <h2 className="max-w-104 font-serif text-4xl leading-[1.08] md:text-6xl">
              {isLogin
                ? "Curated Spaces for the Discerning Traveler."
                : "Join the Inner Circle. Begin your journey with Royal Reserve."}
            </h2>
            <p className="mt-4 max-w-xl text-base text-[#ede6d7]/90 md:text-xl">
              {isLogin
                ? "Beyond the stay, we offer a sanctuary of refined elegance and unparalleled service."
                : "Gain access to members-only pricing, bespoke concierge services, and private residences."}
            </p>
          </div>
        </section>

        <section className="flex w-full items-center justify-center px-5 py-8 md:max-w-130 md:px-10">
          <div className="w-full max-w-90">
            <p className="mb-10 font-serif text-4xl font-semibold tracking-[0.08em] text-[#122741]">
              ROYAL RESERVE
            </p>

            <div className="mb-7">
              <h1 className="font-serif text-5xl text-[#122741]">
                {isLogin ? "Welcome Back" : "Create Your Account"}
              </h1>
              <p className="mt-3 text-[15px] leading-6 text-[#61666f]">
                {isLogin
                  ? "Experience the pinnacle of hospitality. Please enter your details to continue."
                  : "Gain access to members-only pricing, bespoke concierge services, and our portfolio of private residences."}
              </p>
            </div>

            <div className="mb-8 grid grid-cols-2 gap-3">
              <button
                type="button"
                className="flex h-11 items-center justify-center gap-2 rounded border border-[#dbd9d3] bg-white text-xs font-semibold tracking-[0.08em] text-[#424953] uppercase transition-colors hover:bg-[#f6f6f5]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 10.2v3.96h5.51c-.24 1.27-.96 2.34-2.04 3.07l3.3 2.56c1.92-1.77 3.03-4.37 3.03-7.47 0-.67-.06-1.31-.17-1.92H12z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 22c2.75 0 5.06-.91 6.74-2.47l-3.3-2.56c-.91.61-2.08.98-3.44.98-2.65 0-4.89-1.78-5.69-4.17H2.9v2.62A10 10 0 0012 22z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M6.31 13.78a5.99 5.99 0 010-3.56V7.6H2.9a10 10 0 000 8.8l3.41-2.62z"
                  />
                  <path
                    fill="#4285F4"
                    d="M12 6.05c1.5 0 2.84.52 3.9 1.54l2.92-2.92C17.05 3.06 14.74 2 12 2A10 10 0 002.9 7.6l3.41 2.62c.8-2.4 3.04-4.17 5.69-4.17z"
                  />
                </svg>
                Google
              </button>
              <button
                type="button"
                className="flex h-11 items-center justify-center gap-2 rounded border border-[#dbd9d3] bg-white text-xs font-semibold tracking-[0.08em] text-[#424953] uppercase transition-colors hover:bg-[#f6f6f5]"
              >
                <Facebook className="h-4 w-4 text-[#1877f2]" />
                Facebook
              </button>
            </div>

            <div className="mb-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-[#d7d4ce]" />
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9b9d9f] uppercase">
                {isLogin ? "Or continue with email" : "Or register via email"}
              </p>
              <div className="h-px flex-1 bg-[#d7d4ce]" />
            </div>

            {notice && (
              <div className="mb-6 rounded border border-[#e7d9b6] bg-[#fff7df] px-4 py-3 text-sm text-[#7a5a18]">
                {notice}
              </div>
            )}

            <AuthSwitcher />
            {mode === "login" ? <LoginForm /> : <RegisterForm />}
            <AuthLink />
          </div>
        </section>
      </div>
    </div>
  );
};

export const AuthPage = () => (
  <AuthSwitcherProvider>
    <AuthContent />
  </AuthSwitcherProvider>
);
