import { useMemo, useState } from "react";
import { PageContainer } from "../components/layout/PageContainer";
import { DownloadTable } from "../components/mods/ModComponents";
import { allReleases, mods } from "../data/mods";
import { useI18n } from "../i18n";

export function DownloadsPage() {
  const { t } = useI18n();
  const [mod, setMod] = useState("All");
  const [loader, setLoader] = useState("All");
  const [type, setType] = useState("All");
  const rows = useMemo(
    () =>
      allReleases.filter(
        (x) => (mod === "All" || x.mod.slug === mod) && (loader === "All" || x.release.loader === loader) && (type === "All" || x.release.releaseType === type)
      ),
    [mod, loader, type]
  );
  const selectField = (label: string, value: string, setter: (s: string) => void, opts: [string, string][]) => (
    <label key={label} className="text-sm text-secondary">
      {t(label)}
      <select value={value} onChange={(e) => setter(e.target.value)} className="mt-2 w-full rounded border border-border bg-background p-3 text-primary">
        {opts.map(([v, n]) => (
          <option key={v} value={v}>
            {n}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <PageContainer className="py-16">
      <p className="font-bold uppercase tracking-[.18em] text-emerald">{t("dl.eyebrow")}</p>
      <h1 className="mt-2 text-4xl font-black sm:text-5xl">{t("dl.title")}</h1>
      <p className="mt-4 max-w-2xl text-secondary">{t("dl.body")}</p>
      <div className="my-10 grid gap-3 rounded-xl border border-border bg-surface p-4 md:grid-cols-3">
        {selectField("dl.mod", mod, setMod, [["All", t("filter.all")], ...mods.map((m) => [m.slug, m.name] as [string, string])])}
        {selectField("filter.loader", loader, setLoader, [["All", t("filter.all")], ...Array.from(new Set(mods.flatMap((m) => m.loaders))).map((v) => [v, v] as [string, string])])}
        {selectField("dl.releaseType", type, setType, [["All", t("filter.all")], ["stable", t("type.stable")], ["beta", t("type.beta")]])}
      </div>
      <DownloadTable rows={rows} />
    </PageContainer>
  );
}
