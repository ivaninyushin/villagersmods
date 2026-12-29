import { Link } from "react-router";
import type { Mod, ModRelease } from "../../types/mod";
import { Badge, Button } from "../ui/Primitives";
import { useI18n, useText } from "../../i18n";

export function ModCard({ mod }: { mod: Mod }) {
  const { t } = useI18n();
  const text = useText();
  return (
    <article className="stone group overflow-hidden rounded-xl border border-border bg-surface transition hover:-translate-y-1 hover:border-emerald/60">
      <div className="grid aspect-[16/8] place-items-center overflow-hidden bg-[radial-gradient(circle_at_center,#3b0811,#080b0d_70%)]">
        <img src={mod.image} alt="" loading="lazy" className={`h-full w-full ${mod.slug === "ruby-items" ? "object-contain p-5" : "object-cover opacity-85"}`} />
      </div>
      <div className="p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {mod.categories.map((c) => (
            <Badge key={c}>{t(`cat.${c}`)}</Badge>
          ))}
        </div>
        <h3 className="text-xl font-extrabold">{mod.name}</h3>
        <p className="mt-2 min-h-12 text-secondary">{text(mod.shortDescription)}</p>
        <div className="my-5 flex flex-wrap gap-2">
          <Badge tone="emerald">v{mod.latestVersion}</Badge>
          {mod.loaders.map((l) => (
            <Badge tone="diamond" key={l}>{l}</Badge>
          ))}
        </div>
        <Link to={`/mods/${mod.slug}`} className="font-bold text-emerald">{t("card.viewMod")}</Link>
      </div>
    </article>
  );
}

export function ModGrid({ mods }: { mods: Mod[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {mods.map((m) => (
        <ModCard key={m.slug} mod={m} />
      ))}
    </div>
  );
}

export function ReleaseCard({ mod, release }: { mod: Mod; release: ModRelease }) {
  const { t } = useI18n();
  return (
    <article className="grid gap-4 rounded-lg border border-border bg-elevated p-5 md:grid-cols-[1.5fr_repeat(4,1fr)_auto] md:items-center">
      <div>
        <p className="font-bold">{mod.name}</p>
        <p className="text-sm text-muted">v{release.version}</p>
      </div>
      <span>{release.minecraftVersion}</span>
      <Badge tone="diamond">{release.loader}</Badge>
      <Badge tone={release.releaseType === "stable" ? "emerald" : "gold"}>{t(`type.${release.releaseType}`)}</Badge>
      {release.releaseDate ? <time className="text-secondary">{release.releaseDate}</time> : <span className="text-secondary">—</span>}
      <Button href={release.downloadUrl} className="min-h-10 px-4 py-2">{t("release.download")}</Button>
    </article>
  );
}

export function DownloadTable({ rows }: { rows: { mod: Mod; release: ModRelease }[] }) {
  return (
    <div className="space-y-3">
      {rows.map(({ mod, release }) => (
        <ReleaseCard key={`${mod.slug}-${release.version}-${release.loader}`} mod={mod} release={release} />
      ))}
    </div>
  );
}
