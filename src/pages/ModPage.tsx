import { Link, useParams } from "react-router";
import { DownloadTable } from "../components/mods/ModComponents";
import { Badge, Button, Callout, SectionHeading } from "../components/ui/Primitives";
import { PageContainer } from "../components/layout/PageContainer";
import { mods } from "../data/mods";
import { useI18n, useText } from "../i18n";
import { NotFoundPage } from "./NotFoundPage";

export function ModPage() {
  const { slug } = useParams();
  const { t } = useI18n();
  const text = useText();
  const mod = mods.find((m) => m.slug === slug);
  if (!mod) return <NotFoundPage />;
  return (
    <>
      <section className="relative min-h-[520px] overflow-hidden border-b border-border">
        <img src={mod.image} alt={`${mod.name} mod world`} className={`absolute inset-0 h-full w-full ${mod.slug === "ruby-items" ? "object-contain p-16 opacity-70" : "object-cover"}`} />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <PageContainer className="relative flex min-h-[520px] items-center py-16">
          <div className="max-w-2xl">
            <div className="flex gap-2">
              {mod.categories.map((c) => (
                <Badge key={c}>{t(`cat.${c}`)}</Badge>
              ))}
            </div>
            <h1 className="mt-5 text-5xl font-black sm:text-6xl">{mod.name}</h1>
            <p className="mt-4 text-xl text-secondary">{text(mod.tagline)}</p>
            <div className="mt-7 flex gap-3">
              <Button href="#download">{t("mod.download", { version: mod.latestVersion })}</Button>
              <Button href="https://github.com/" className="border-border bg-background/70 text-primary">{t("mod.github")}</Button>
            </div>
          </div>
        </PageContainer>
      </section>
      <PageContainer className="py-20">
        <section>
          <SectionHeading eyebrow={t("overview.eyebrow")} title={t("overview.title")} body={text(mod.description)} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mod.features.map((f, i) => (
              <article key={i} className="stone border border-border bg-surface p-6">
                <span className="text-sm font-black text-emerald">0{i + 1}</span>
                <h3 className="mt-8 text-lg font-bold">{text(f)}</h3>
              </article>
            ))}
          </div>
        </section>
        {mod.screenshots && mod.screenshots.length > 0 && (
          <section className="pt-20">
            <SectionHeading eyebrow={t("gallery.eyebrow")} title={t("gallery.title")} body={t("gallery.body")} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {mod.screenshots.map((screenshot, index) => (
                <figure key={screenshot.src} className={`group overflow-hidden rounded-lg border border-border bg-surface ${index < 2 ? "lg:col-span-2" : ""}`}>
                  <img src={screenshot.src} alt={text(screenshot.alt)} loading="lazy" className="aspect-video h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]" />
                </figure>
              ))}
            </div>
          </section>
        )}
        <section className="pt-20">
          <SectionHeading eyebrow={t("compat.eyebrow")} title={t("compat.title")} />
          <div className="flex flex-wrap gap-3">
            {mod.minecraftVersions.map((v) => (
              <Badge tone="emerald" key={v}>
                {t("badge.minecraft")} {v}
              </Badge>
            ))}
            {mod.loaders.map((l) => (
              <Badge tone="diamond" key={l}>{l}</Badge>
            ))}
          </div>
          <Callout>
            <strong>{t("compat.install")}</strong> {t("compat.note")}
          </Callout>
        </section>
        <section id="download" className="pt-20">
          <SectionHeading eyebrow={t("downloads.eyebrow")} title={t("downloads.title")} body={t("downloads.body")} />
          <DownloadTable rows={mod.releases.map((release) => ({ mod, release }))} />
        </section>
        <section className="pt-20">
          <SectionHeading eyebrow={t("related.eyebrow")} title={t("related.title")} />
          <div className="flex flex-wrap gap-4">
            {mods
              .filter((m) => m.slug !== mod.slug)
              .map((m) => (
                <Link className="rounded border border-border bg-surface px-5 py-4 font-bold hover:border-emerald" key={m.slug} to={`/mods/${m.slug}`}>
                  {m.name} →
                </Link>
              ))}
          </div>
        </section>
      </PageContainer>
    </>
  );
}
