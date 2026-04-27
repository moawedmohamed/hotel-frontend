import { useForm } from "react-hook-form";
import { AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Input, Button } from "../../../shared/ui";
import type { AxiosError } from "axios";
import { useLogin } from "../hooks/useLogin";
import type { LoginCredentials } from "../types/auth.types";

interface ApiError {
  message?: string;
}

const resolveLoginError = (error: unknown): string => {
  const axiosError = error as AxiosError<ApiError>;
  return (
    axiosError.response?.data?.message ||
    axiosError.message ||
    "Login failed. Please try again."
  );
};

export const LoginForm = () => {
  const navigate = useNavigate();
  const { mutateAsync: login, isPending, error, reset } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginCredentials>();

  const onSubmit = async (data: LoginCredentials) => {
    try {
      await login(data);
      navigate("/", { replace: true });
    } catch {
      // Error is handled by mutation state
    }
  };

  const errorMessage = error ? resolveLoginError(error) : null;

  return (
    <div>
      {errorMessage && (
        <div
          className="mb-6 flex items-center gap-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600"
          onClick={reset}
        >
          <AlertCircle size={16} />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="Email Address"
          type="email"
          placeholder="concierge@royalreserve.com"
          className="h-11 rounded-none border-x-0 border-t-0 border-b-[#cfd2d8] bg-[#eeecea] px-3 text-[#384151] placeholder:text-[#a2a7b0] focus:border-b-[#9ca3af]"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
          error={errors.email?.message}
        />

        <Input
          label="Password"
          type="password"
          placeholder=".........."
          showPasswordToggle
          className="h-11 rounded-none border-x-0 border-t-0 border-b-[#cfd2d8] bg-[#eeecea] px-3 text-[#384151] placeholder:text-[#a2a7b0] focus:border-b-[#9ca3af]"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
          error={errors.password?.message}
        />

        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.08em] text-[#8b9098]">
          <span>Strength: Exceptional</span>
          <button type="button" className="font-semibold hover:text-[#1f2937]">
            Forgot password?
          </button>
        </div>

        <div className="h-0.75 w-full overflow-hidden rounded bg-[#dbd4c6]">
          <div className="h-full w-[68%] bg-[#ab8a4f]" />
        </div>

        <label className="flex items-center gap-2 text-sm text-[#6e737b]">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border border-[#c8cad0]"
          />
          <span>Remember my preference for 30 days</span>
        </label>

        <Button
          type="submit"
          className="h-12 w-full rounded bg-[#062648] text-base font-semibold text-white hover:bg-[#0b315c]"
          loading={isPending}
          size="lg"
        >
          Sign In to My Suite
        </Button>

        <p className="pt-2 text-center text-[11px] tracking-[0.06em] text-[#b3b0a9] uppercase">
          © 2024 Royal Reserve Luxury Group. All rights reserved.
        </p>
      </form>
    </div>
  );
};
