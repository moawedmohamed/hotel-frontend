import { useState, type ReactNode } from "react";
import {
  AuthSwitcherContext,
  type AuthMode,
  useAuthSwitcher,
} from "./authSwitcher.context";

interface AuthSwitcherProps {
  children: ReactNode;
}

export const AuthSwitcherProvider = ({ children }: AuthSwitcherProps) => {
  const [mode, setMode] = useState<AuthMode>("login");

  return (
    <AuthSwitcherContext.Provider value={{ mode, setMode }}>
      {children}
    </AuthSwitcherContext.Provider>
  );
};

export const AuthSwitcher = () => {
  const { mode, setMode } = useAuthSwitcher();

  return (
    <div className="flex items-center justify-center gap-2 mb-6 p-1 bg-gray-100 rounded-lg">
      <button
        type="button"
        onClick={() => setMode("login")}
        className={`px-6 py-2 text-sm font-semibold rounded-md transition-all duration-200 ${
          mode === "login"
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        Log in
      </button>
      <button
        type="button"
        onClick={() => setMode("register")}
        className={`px-6 py-2 text-sm font-semibold rounded-md transition-all duration-200 ${
          mode === "register"
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        Sign up
      </button>
    </div>
  );
};

export const AuthLink = () => {
  const { mode, setMode } = useAuthSwitcher();

  return (
    <p className="text-center text-sm text-gray-500 mt-6">
      {mode === "login" ? (
        <>
          Don't have an account?{" "}
          <button
            type="button"
            onClick={() => setMode("register")}
            className="text-gray-900 font-semibold hover:underline"
          >
            Sign up
          </button>
        </>
      ) : (
        <>
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => setMode("login")}
            className="text-gray-900 font-semibold hover:underline"
          >
            Log in
          </button>
        </>
      )}
    </p>
  );
};
