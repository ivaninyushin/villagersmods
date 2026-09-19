import { useState, type FormEvent } from "react";
import hero from "../assets/backgrounds/dmm-hero-emerald-world.png";
import { PageContainer } from "../components/layout/PageContainer";
import { SectionHeading } from "../components/ui/Primitives";
import { useI18n } from "../i18n";

const fieldClasses =
  "w-full rounded border border-border bg-surface px-4 py-2.5 text-primary placeholder:text-muted";

export function RegisterPage() {
  const { t } = useI18n();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="relative overflow-hidden">
      <img
        src={hero}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-background/70" />
      <PageContainer className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center py-20">
        <div className="w-full max-w-xl">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-border bg-surface/90 p-7 backdrop-blur-md"
          >
            <SectionHeading
              eyebrow={t("register.eyebrow")}
              title={t("register.title")}
              body={t("register.body")}
            />
            <div className="grid gap-5">
              <div>
                <label htmlFor="register-username" className="mb-1.5 block text-sm font-semibold text-secondary">
                  {t("register.username")}
                </label>
                <input
                  id="register-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  className={fieldClasses}
                />
              </div>
              <div>
                <label htmlFor="register-email" className="mb-1.5 block text-sm font-semibold text-secondary">
                  {t("register.email")}
                </label>
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={fieldClasses}
                />
              </div>
              <div>
                <label htmlFor="register-password" className="mb-1.5 block text-sm font-semibold text-secondary">
                  {t("register.password")}
                </label>
                <input
                  id="register-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className={fieldClasses}
                />
              </div>
              <div>
                <label htmlFor="register-password-confirm" className="mb-1.5 block text-sm font-semibold text-secondary">
                  {t("register.confirmPassword")}
                </label>
                <input
                  id="register-password-confirm"
                  name="passwordConfirm"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className={fieldClasses}
                />
              </div>
              <label className="flex items-start gap-3 text-sm text-secondary">
                <input type="checkbox" name="terms" required className="mt-1 h-4 w-4 accent-emerald" />
                <span>{t("register.terms")}</span>
              </label>
              <button
                type="submit"
                className="rounded border border-emerald bg-emerald px-5 py-2.5 font-bold text-background transition hover:bg-[#34d778]"
              >
                {t("register.submit")}
              </button>
              {submitted && (
                <p className="rounded border border-emerald/40 bg-emerald/5 p-4 text-sm text-emerald" role="status">
                  {t("register.submitted")}
                </p>
              )}
            </div>
          </form>
          <p className="mt-6 text-center text-sm text-secondary">{t("register.note")}</p>
        </div>
      </PageContainer>
    </section>
  );
}
