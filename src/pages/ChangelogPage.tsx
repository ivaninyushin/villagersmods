import { PageContainer } from "../components/layout/PageContainer";
import { Badge } from "../components/ui/Primitives";
import { allReleases } from "../data/mods";
import { useI18n, useText } from "../i18n";

export function ChangelogPage() {
  const { t } = useI18n();
  const text = useText();
  return (
    <PageContainer className="py-16">
      <p className="font-bold uppercase tracking-[.18em] text-emerald">{t("log.eyebrow")}</p>
      <h1 className="mt-2 text-4xl font-black sm:text-5xl">{t("log.title")}</h1>
      <div className="mt-12 space-y-6">
        {allReleases.map(({ mod, release }) => (
          <article key={mod.slug + release.version} className="border-l-2 border-emerald bg-surface p-6">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-bold">
                {mod.name} {release.version}
              </h2>
              <Badge tone={release.releaseType === "stable" ? "emerald" : "gold"}>{t(`type.${release.releaseType}`)}</Badge>
              <time className="text-sm text-secondary">{release.releaseDate}</time>
            </div>
            <ul className="mt-4 list-inside list-square space-y-2 text-secondary">
              {release.changelog?.map((n) => (
                <li key={n.en}>{text(n)}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </PageContainer>
  );
}
