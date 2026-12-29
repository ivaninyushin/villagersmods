import { useMemo, useState } from "react";
import { PageContainer } from "../components/layout/PageContainer";
import { ModGrid } from "../components/mods/ModComponents";
import { mods } from "../data/mods";
import { useI18n } from "../i18n";

export function ModsPage() {
  const { t } = useI18n();
  const [q, setQ] = useState("");
  const [loader, setLoader] = useState("All");
  const [version, setVersion] = useState("All");
  const [category, setCategory] = useState("All");
  const found = useMemo(
    () =>
      mods.filter(
        (m) =>
          (m.name + " " + m.shortDescription.en + " " + m.shortDescription.fi).toLowerCase().includes(q.toLowerCase()) &&
          (loader === "All" || m.loaders.includes(loader as never)) &&
          (version === "All" || m.minecraftVersions.includes(version)) &&
          (category === "All" || m.categories.includes(category))
      ),
    [q, loader, version, category]
  );
  const selectField = (label: string, value: string, setter: (s: string) => void, opts: [string, string][]) => (
    <label key={label} className="text-sm text-secondary">
      {t(label)}
      <select value={value} onChange={(e) => setter(e.target.value)} className="mt-2 w-full rounded border border-border bg-background px-3 py-3 text-primary">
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
      <p className="font-bold uppercase tracking-[.18em] text-emerald">{t("mods.eyebrow")}</p>
      <h1 className="mt-2 text-4xl font-black sm:text-5xl">{t("mods.title")}</h1>
      <p className="mt-4 max-w-2xl text-secondary">{t("mods.body")}</p>
      <div className="my-10 grid gap-3 rounded-xl border border-border bg-surface p-4 md:grid-cols-4">
        <label className="text-sm text-secondary">
          {t("filter.search")}
          <input value={q} onChange={(e) => setQ(e.target.value)} className="mt-2 w-full rounded border border-border bg-background px-3 py-3 text-primary" placeholder={t("filter.searchPlaceholder")} />
        </label>
        {selectField("filter.version", version, setVersion, [["All", t("filter.all")], ...Array.from(new Set(mods.flatMap((m) => m.minecraftVersions))).map((v) => [v, v] as [string, string])])}
        {selectField("filter.loader", loader, setLoader, [["All", t("filter.all")], ...Array.from(new Set(mods.flatMap((m) => m.loaders))).map((v) => [v, v] as [string, string])])}
        {selectField("filter.category", category, setCategory, [
          ["All", t("filter.all")],
          ["Creatures", t("cat.Creatures")],
          ["Bosses", t("cat.Bosses")],
          ["Combat", t("cat.Combat")],
          ["Mining", t("cat.Mining")],
          ["Equipment", t("cat.Equipment")],
          ["Exploration", t("cat.Exploration")],
        ])}
      </div>
      {found.length ? (
        <ModGrid mods={found} />
      ) : (
        <div className="rounded-xl border border-border bg-surface p-12 text-center text-secondary">{t("mods.none")}</div>
      )}
    </PageContainer>
  );
}
