import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, Eye, EyeOff, ListChecks } from "lucide-react";
import { isAxiosError } from "axios";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { api } from "./api";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    document.title = "Sign in - Taskm";
  }, []);

  useEffect(() => {
    const googleError = searchParams.get("google_error");
    if (!googleError) return;

    const messages: Record<string, string> = {
      account_unavailable: "This account is unavailable. Contact your workspace administrator.",
      cancelled: "Google sign-in was cancelled.",
      failed: "Google sign-in could not be completed. Please try again.",
      not_configured: "Google sign-in isn't configured yet. Add the Google OAuth credentials to the server environment.",
    };
    setMessage(messages[googleError] ?? messages.failed);
    setSearchParams({}, { replace: true });
  }, [searchParams, setSearchParams]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      await api.post("/auth/login", { email, password });
      navigate("/home", { replace: true });
    } catch (error) {
      const serverMessage = isAxiosError<{ error?: string }>(error)
        ? error.response?.data.error
        : undefined;
      setMessage(serverMessage ?? "Unable to reach the sign-in service. Check that the API server is running.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-story" aria-label="About Taskm">
        <a className="login-brand" href="/home" aria-label="Taskm home">
          <span className="brand-mark"><CalendarDays size={18} strokeWidth={2.2} /></span>
          <span className="brand-name">taskm</span>
        </a>

        <div className="login-story-content">
          <span className="login-eyebrow"><span className="status-dot" /> A LITTLE MORE IN RHYTHM</span>
          <h1>Make space for your best work.</h1>
          <p className="login-story-copy">
            A calmer place to bring your plans together, make progress, and
            keep good work moving.
          </p>

          <div className="login-preview">
            <div className="preview-heading">
              <span className="preview-icon"><ListChecks size={17} /></span>
              <span><strong>A clear head start</strong><small>Today, at a glance</small></span>
              <span className="preview-count">2 of 4</span>
            </div>
            <div className="preview-task">
              <span className="preview-check preview-check-done"><span /></span>
              <span className="preview-task-copy"><strong>Share the latest prototype</strong><small>Product launch <i className="preview-dot preview-dot-violet" /></small></span>
              <span className="preview-avatar preview-avatar-peach">MC</span>
            </div>
            <div className="preview-task">
              <span className="preview-check"><span /></span>
              <span className="preview-task-copy"><strong>Review this week's priorities</strong><small>Team operations <i className="preview-dot preview-dot-green" /></small></span>
              <span className="preview-avatar preview-avatar-lilac">AM</span>
            </div>
          </div>
        </div>

        <p className="login-story-footer">Thoughtful planning. Room to breathe.</p>
      </section>

      <section className="login-form-panel" aria-labelledby="login-title">
        <div className="login-form-wrap">
          <div className="login-mobile-brand">
            <span className="brand-mark"><CalendarDays size={18} strokeWidth={2.2} /></span>
            <span className="brand-name">taskm</span>
          </div>
          <div className="login-heading">
            <span className="login-eyebrow">WELCOME BACK</span>
            <h2 id="login-title">Sign in to Taskm</h2>
            <p>Pick up right where you left off.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                autoComplete="email"
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                }}
                placeholder="you@company.com"
                required
                type="email"
                value={email}
              />
            </div>

            <div className="login-field">
              <label htmlFor="login-password">Password</label>
              <span className="login-password-wrap">
                <input
                  id="login-password"
                  autoComplete="current-password"
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setMessage("");
                  }}
                  placeholder="Enter your password"
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                />
                <button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="password-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
              <button
                className="login-inline-link"
                onClick={() => setMessage("Password recovery isn't available yet.")}
                type="button"
              >
                Forgot password?
              </button>
            </div>

            {message && <p className="login-message" role="alert">{message}</p>}

            <button className="login-submit" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Signing in..." : "Sign in"} {!isSubmitting && <ArrowRight size={16} />}
            </button>
          </form>
          <p className="login-help">
            Need an account? <Link to="/register">Create one</Link>
          </p>
        </div>
        <footer className="login-legal">
          <span>© {new Date().getFullYear()} Taskm</span>
          <span>Made for good work.</span>
        </footer>
      </section>
    </main>
  );
}

export default LoginPage;
