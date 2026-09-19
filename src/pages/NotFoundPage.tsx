import { Link } from "react-router";
import { useI18n } from "../i18n";

export function NotFoundPage() {
  const { t } = useI18n();
  return (
    <section className="flex min-h-[65vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[.2em] text-emerald">404</p>
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{t("notfound.title")}</h1>
      <p className="text-secondary">{t("notfound.body")}</p>
      <Link
        to="/"
        className="mt-2 inline-flex min-h-11 items-center justify-center rounded border border-emerald bg-emerald px-6 py-3 font-bold text-background"
      >
        {t("notfound.home")}
      </Link>
    </section>
  );
}
