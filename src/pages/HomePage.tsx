import { Link } from "react-router";
import hero from "../assets/backgrounds/dmm-hero-emerald-world.png";
import tech from "../assets/backgrounds/dmm-content-tech-workshop.png";
import explore from "../assets/backgrounds/dmm-content-exploration-world.png";
import { PageContainer } from "../components/layout/PageContainer";
import { ModGrid } from "../components/mods/ModComponents";
import { Button, SectionHeading } from "../components/ui/Primitives";
import { allReleases, mods } from "../data/mods";
import { useI18n } from "../i18n";

export function HomePage() {
  const { t } = useI18n();
  return (
    <>
      <section className="relative min-h-[650px] overflow-hidden border-b border-border">
        <img src={hero} alt="Emerald portal overlooking a floating voxel world" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-background/10" />
        <PageContainer className="relative flex min-h-[650px] items-center py-20">
          <div className="max-w-2xl">
            <p className="mb-5 font-bold uppercase tracking-[.22em] text-emerald">{t("home.eyebrow")}</p>
            <h1 className="text-5xl font-black leading-[.95] tracking-tight sm:text-7xl">
              {t("home.titleA")}
              <br />
              <span className="text-emerald">{t("home.titleB")}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-secondary">{t("home.lead")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/mods">{t("home.browseMods")}</Button>
              <Button href="/downloads" className="border-border bg-surface/80 text-primary">{t("home.downloads")}</Button>
            </div>
          </div>
        </PageContainer>
      </section>
      <PageContainer>
        <section className="py-24">
          <SectionHeading eyebrow={t("featured.eyebrow")} title={t("featured.title")} body={t("featured.body")} />
          <ModGrid mods={mods} />
        </section>
        <section className="grid overflow-hidden rounded-xl border border-border bg-surface lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <SectionHeading eyebrow={t("tech.eyebrow")} title={t("tech.title")} body={t("tech.body")} />
            <Link to="/mods/dimensional-machines" className="font-bold text-emerald">{t("tech.cta")}</Link>
          </div>
          <img src={tech} alt="Voxel technology workshop with glowing machinery" loading="lazy" className="h-full min-h-72 w-full object-cover" />
        </section>
        <section className="grid overflow-hidden rounded-xl border border-border bg-surface lg:grid-cols-2">
          <img src={explore} alt="Emerald fantasy world with floating islands" loading="lazy" className="h-full min-h-72 w-full object-cover lg:order-1" />
          <div className="p-8 sm:p-12 lg:order-2">
            <SectionHeading eyebrow={t("explore.eyebrow")} title={t("explore.title")} body={t("explore.body")} />
            <Link to="/mods/emerald-frontiers" className="font-bold text-emerald">{t("explore.cta")}</Link>
          </div>
        </section>
        <section className="py-24">
          <SectionHeading eyebrow={t("latest.eyebrow")} title={t("latest.title")} />
          {allReleases.slice(0, 3).map(({ mod, release }) => (
            <div key={mod.slug + release.version} className="flex flex-wrap items-center justify-between gap-4 border-b border-border py-5">
              <div>
                <p className="font-bold">
                  {mod.name} <span className="text-emerald">v{release.version}</span>
                </p>
                <p className="text-sm text-secondary">
                  {t("home.minecraft")} {release.minecraftVersion} · {release.loader}
                </p>
              </div>
              <time className="text-secondary">{release.releaseDate}</time>
            </div>
          ))}
        </section>
      </PageContainer>
    </>
  );
}
