import emblem from "../assets/branding/villagers-mods-logo.png";
import { PageContainer } from "../components/layout/PageContainer";
import { SectionHeading } from "../components/ui/Primitives";
import { useI18n } from "../i18n";

export function AboutPage() {
  const { t } = useI18n();
  return (
    <PageContainer className="grid gap-12 py-16 lg:grid-cols-2 lg:items-center">
      <div>
        <SectionHeading eyebrow={t("about.eyebrow")} title={t("about.title")} body={t("about.body")} />
        <p className="leading-7 text-secondary">{t("about.more")}</p>
      </div>
      <img src={emblem} alt="Villager's Mods logo with villager and emerald blocks" className="mx-auto w-full max-w-2xl" />
    </PageContainer>
  );
}
