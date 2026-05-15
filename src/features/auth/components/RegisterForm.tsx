import { useForm } from "react-hook-form";
import { AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { AxiosError } from "axios";
import { Input, Button } from "../../../shared/ui";
import { useAuthSwitcher } from "./authSwitcher.context";
import { useRegister } from "../hooks/useRegister";
import type { RegisterData } from "../types/auth.types";

interface ApiError {
  message?: string;
}

const resolveRegisterError = (error: unknown): string => {
  const axiosError = error as AxiosError<ApiError>;
  return (
    axiosError.response?.data?.message ||
    axiosError.message ||
    "Registration failed. Please try again."
  );
};

export const RegisterForm = () => {
  const navigate = useNavigate();
  const { setMode } = useAuthSwitcher();
  const { mutateAsync: registerUser, isPending, error, reset } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterData>();

  const onSubmit = async (data: RegisterData) => {
    try {
      await registerUser(data);
      setMode("login");
      navigate("/auth", { replace: true });
    } catch {
      // Error is handled by mutation state
    }
  };

  const errorMessage = error ? resolveRegisterError(error) : null;

  return (
    <div className="mt-30">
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
          label="Full name"
          type="text"
          placeholder="Johnathan Sterling"
          className="h-11 rounded-none border-x-0 border-t-0 border-b-[#cfd2d8] bg-[#eeecea] px-3 text-[#384151] placeholder:text-[#a2a7b0] focus:border-b-[#9ca3af]"
          {...register("username", {
            required: "Name is required",
          })}
          error={errors.username?.message}
        />

        <Input
          label="Email address"
          type="email"
          placeholder="sterling@residence.com"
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
          label="Security password"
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

        <div className="h-0.75 w-full overflow-hidden rounded bg-[#dbd4c6]">
          <div className="h-full w-[74%] bg-[#ab8a4f]" />
        </div>

        <label className="flex items-start gap-2 text-sm text-[#6e737b]">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border border-[#c8cad0]"
          />
          <span>I agree to the Terms of Service and Privacy Policy.</span>
        </label>

        <Button
          type="submit"
          className="h-12 w-full rounded bg-[#062648] text-base font-semibold text-white hover:bg-[#0b315c]"
          loading={isPending}
          size="lg"
        >
          Create My Suite Access
        </Button>
      </form>
    </div>
  );
};
