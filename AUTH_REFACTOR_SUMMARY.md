# Auth Flow Refactor Summary

## What was changed

- Added React Query to the project and wired it globally in app providers.
- Refactored auth state management to keep only session state in Zustand.
- Removed API side effects from the store and moved request logic into custom React Query hooks.
- Updated login/register components to use mutation hooks instead of store methods.
- Migrated verify-email page from manual `useEffect + axios` to React Query mutation hook.
- Kept `/auth/verify-email` route active and public.

## New custom hooks

- `useLogin`
- `useRegister`
- `useLogout`
- `useGetProfile`
- `useVerifyEmail`
- `useResendTokenVerification`

## Redirect behavior implemented

- After register success: switch auth mode to login and stay on `/auth`.
- After login success: redirect to `/` home page.

## Login failure flicker issue

- Error state is now mutation-scoped and not tied to global store resets.
- Removed auth-page hydration effect that could cause unnecessary re-renders/reset behavior.
- Failed login error now remains visible until next action/reset.

## Files touched

- `src/app/providers.tsx`
- `src/features/auth/store/authStore.ts`
- `src/features/auth/api/authApi.ts`
- `src/features/auth/components/LoginForm.tsx`
- `src/features/auth/components/RegisterForm.tsx`
- `src/features/auth/components/VerifyEmail.tsx`
- `src/features/auth/hooks/useAuth.ts`
- `src/features/auth/hooks/useLogin.ts`
- `src/features/auth/hooks/useRegister.ts`
- `src/features/auth/hooks/useLogout.ts`
- `src/features/auth/hooks/useGetProfile.ts`
- `src/features/auth/hooks/useVerifyEmail.ts`
- `src/features/auth/hooks/useResendTokenVerification.ts`
- `src/pages/auth/index.tsx`
- `package.json`
- `pnpm-lock.yaml`

## Open questions for product/API alignment

1. Verify endpoint method: currently implemented as GET `/users/verify-email?token=...`. Confirm this is final backend contract.
2. Resend endpoint payload: currently POST `/users/resend-verification-email` with `{ email }`. Confirm required payload fields.
3. Register payload mapping: `fullname` is currently mapped to `name` for API submission. Confirm if backend prefers `firstName/lastName`.
4. On register success, should we show a toast message before switching to login mode?
5. Should verify-email success auto-redirect to `/auth` after a delay, or keep manual link only?
