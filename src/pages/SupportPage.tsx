import { PageContainer } from "../components/layout/PageContainer";
import { Callout, SectionHeading } from "../components/ui/Primitives";
import { useI18n } from "../i18n";

export function SupportPage() {
  const { t } = useI18n();
  return (
    <PageContainer className="py-16">
      <SectionHeading eyebrow={t("support.eyebrow")} title={t("support.title")} body={t("support.body")} />
      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-xl border border-border bg-surface p-7">
          <h2 className="text-xl font-bold">{t("support.bugTitle")}</h2>
          <p className="mt-3 text-secondary">{t("support.bugBody")}</p>
          <a href="https://github.com/" className="mt-6 inline-block font-bold text-emerald">{t("support.bugCta")}</a>
        </article>
        <article className="rounded-xl border border-border bg-surface p-7">
          <h2 className="text-xl font-bold">{t("support.helpTitle")}</h2>
          <p className="mt-3 text-secondary">{t("support.helpBody")}</p>
          <a href="/downloads" className="mt-6 inline-block font-bold text-emerald">{t("support.helpCta")}</a>
        </article>
      </div>
      <div className="mt-8">
        <Callout>{t("support.callout")}</Callout>
      </div>
    </PageContainer>
  );
}
