import { isRouteErrorResponse, useNavigate, useRouteError } from "react-router-dom";

export const RouteErrorPage = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  let title = "Something went wrong";
  let message = "An unexpected error occurred. Please try again.";

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`;
    message =
      typeof error.data === "string"
        ? error.data
        : "The page you requested is unavailable right now.";
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="min-h-screen bg-[#f4f2ef] px-6 py-10">
      <div className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center rounded-2xl border border-[#d8d3cb] bg-[#f6f4f1] p-8 shadow-[0_20px_60px_rgba(20,26,37,0.14)]">
        <div className="w-full max-w-xl text-center">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#7f6a42] uppercase">
            Royal Reserve
          </p>
          <h1 className="font-serif text-4xl text-[#122741] md:text-5xl">{title}</h1>
          <p className="mt-4 text-base leading-7 text-[#61666f]">{message}</p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              className="h-11 min-w-40 rounded bg-[#062648] px-6 text-sm font-semibold text-white hover:bg-[#0b315c]"
              onClick={() => navigate("/auth")}
            >
              Go to Auth
            </button>
            <button
              type="button"
              className="h-11 min-w-40 rounded border border-[#c9c4bc] bg-white px-6 text-sm font-semibold text-[#2f3845] hover:bg-[#f5f4f2]"
              onClick={() => navigate(-1)}
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
