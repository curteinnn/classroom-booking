import background from "../../../assets/background.JPEG";
import ilustrasiAnimasi from "../../../assets/ilustrasi-animasi.svg";
import unindra from "../../../assets/unindra.png";
import useLoginPage from "../hooks/useLoginPage";
import SignupPage from "./SignupPage";

export default function Login() {
  const view = useLoginPage();
  const isLoginView = view.authView === "login";
  const errorMessage = isLoginView ? view.error : view.signupError;

  return (
    <>
      <main
        ref={view.containerRef}
        className="min-h-screen flex items-center justify-center px-6 bg-cover"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="relative m-10 w-80 md:w-150">
          <img
            src={ilustrasiAnimasi}
            alt=""
            className="pointer-events-none absolute -right-36 top-15 z-10 hidden w-120 s:hidden lg:block"
          />

          <div ref={view.cardRef} className="auth-card h-115 w-full">
            <section
              className="auth-face auth-face--front rounded-2xl bg-white p-8 shadow-2xl"
              aria-hidden={!isLoginView}
              inert={!isLoginView}
            >
              <img
                src={unindra}
                alt=""
                className="pointer-events-none hidden lg:block absolute right-6 -top-1 w-40 z-10 md:block"
              />

              <div className="login-title mb-8 text-left">
                <h1 className="text-3xl text-center font-bold text-black md:text-left">
                  Welcome to <br />
                  <span className="smart-class relative inline-block overflow-hidden">
                    <span className="text-blue-950">Smart</span>
                    <span className="text-blue-900">class</span>
                    <span className="smart-shine pointer-events-none absolute -top-1/2 left-full h-[200%] w-8 rotate-[20deg] bg-gradient-to-b from-transparent via-white/80 to-transparent blur-sm" />
                  </span>
                </h1>
              </div>

              <form
                onSubmit={view.handleLoginSubmit}
                className="login-form w-60 space-y-5 md:w-80"
              >
                <div>
                  <label
                    htmlFor="identifier"
                    className="mb-2 block text-sm font-medium text-neutral-700"
                  >
                    Email atau identifier
                  </label>
                  <input
                    id="identifier"
                    type="text"
                    autoComplete="username"
                    value={view.identifier}
                    onChange={view.handleIdentifierChange}
                    placeholder="Masukkan email atau identifier"
                    className="w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none transition focus:border-neutral-900"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium text-neutral-700"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={view.showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={view.password}
                      onChange={view.handlePasswordChange}
                      placeholder="Masukkan password"
                      className="w-full rounded-xl border border-neutral-300 px-4 py-3 pr-12 outline-none transition focus:border-neutral-900"
                      required
                    />
                    <button
                      type="button"
                      aria-label={
                        view.showPassword
                          ? "Sembunyikan password"
                          : "Tampilkan password"
                      }
                      aria-pressed={view.showPassword}
                      onClick={view.handleTogglePassword}
                      className="absolute inset-y-0 right-0 z-20 grid w-11 place-items-center rounded-r-xl text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                      >
                        {view.showPassword ? (
                          <>
                            <path d="M3 3l18 18" />
                            <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                            <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5.5 0 9 7 9 7a16 16 0 0 1-3.1 3.8M6.2 6.2C3.9 7.8 2.5 12 2.5 12s3.5 7 9.5 7a10 10 0 0 0 2.1-.2" />
                          </>
                        ) : (
                          <>
                            <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
                            <circle cx="12" cy="12" r="2.5" />
                          </>
                        )}
                      </svg>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={
                    view.loading || view.isTransitioning || view.isFlipping
                  }
                  className="login-button w-full rounded-xl bg-blue-600 py-3 font-medium text-white disabled:opacity-50"
                >
                  {view.loading
                    ? "Memeriksa akun..."
                    : view.isTransitioning
                      ? "Membuka dashboard..."
                      : "Login"}
                </button>
                <button
                  type="button"
                  onClick={view.showSignup}
                  disabled={view.isFlipping || view.loading}
                  className="block w-full text-sm text-center text-neutral-500 disabled:opacity-50 md:text-left"
                >
                  belum punya akun?{" "}
                  <span className="text-blue-800 font-bold">Signup</span>
                </button>
              </form>
            </section>

            <SignupPage view={view} isActive={!isLoginView} />
          </div>
        </div>
      </main>
      {errorMessage && (
        <div
          role="alert"
          className="fixed left-1/2 top-4 z-[110] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 shadow-lg"
        >
          {errorMessage}
        </div>
      )}
      <div
        ref={view.transitionRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-100 bg-linear-to-br from-blue-600 via-white to-slate-950"
        style={{ clipPath: "circle(0% at 50% 50%)" }}
      />
    </>
  );
}
