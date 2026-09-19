import { NavLink, Outlet } from "react-router";
import { useState } from "react";
import logo from "../../assets/branding/villagers-mods-logo.png";
import footer from "../../assets/backgrounds/dmm-footer-voxel-landscape.png";
import { PageContainer } from "./PageContainer";
import { useI18n, type Language } from "../../i18n";

const links: [string, string][] = [
  ["nav.mods", "/mods"],
  ["nav.downloads", "/downloads"],
  ["nav.changelog", "/changelog"],
  ["nav.about", "/about"],
  ["nav.support", "/support"],
  ["nav.register", "/register"],
];

export function SiteLayout() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const langSelect = (extra = "") => (
    <select
      aria-label="Language"
      value={lang}
      onChange={(e) => setLang(e.target.value as Language)}
      className={`rounded border border-border bg-background px-2 py-1.5 text-sm font-bold text-secondary ${extra}`}
    >
      <option value="en">EN</option>
      <option value="fi">FI</option>
    </select>
  );
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
        <PageContainer className="flex min-h-16 items-center justify-between">
          <NavLink to="/" aria-label="Villager's Mods home">
            <img src={logo} alt="Villager's Mods" className="h-11 w-auto max-w-[230px] object-contain" />
          </NavLink>
          <div className="flex items-center gap-4">
            <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
              {links.map(([n, p]) => (
                <NavLink
                  key={p}
                  to={p}
                  className={({ isActive }) => `text-sm font-semibold ${isActive ? "text-emerald" : "text-secondary hover:text-primary"}`}
                >
                  {t(n)}
                </NavLink>
              ))}
              <NavLink to="/mods" className="rounded border border-emerald px-4 py-2 text-sm font-bold text-emerald">
                {t("header.browseMods")}
              </NavLink>
            </nav>
            {langSelect()}
            <button onClick={() => setOpen(!open)} aria-expanded={open} className="rounded border border-border p-2 lg:hidden">
              {open ? t("menu.close") : t("menu.open")}
            </button>
          </div>
        </PageContainer>
        {open && (
          <nav className="border-t border-border bg-surface px-4 py-4 lg:hidden">
            {links.map(([n, p]) => (
              <NavLink
                key={p}
                to={p}
                onClick={() => setOpen(false)}
                className="block px-3 py-3 font-semibold text-secondary"
              >
                {t(n)}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="relative mt-24 overflow-hidden border-t border-border bg-surface">
        <img src={footer} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-background/80" />
        <PageContainer className="relative grid gap-10 py-16 md:grid-cols-[1.4fr_1fr]">
          <div>
            <img src={logo} alt="Villager's Mods" className="mb-5 h-14 w-auto max-w-full" />
            <p className="max-w-md text-secondary">{t("footer.tagline")}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {links.map(([n, p]) => (
              <NavLink key={p} to={p} className="text-secondary hover:text-emerald">
                {t(n)}
              </NavLink>
            ))}
            <a href="https://github.com/" className="text-secondary">{t("github")}</a>
          </div>
          <p className="border-t border-border pt-6 text-sm text-muted md:col-span-2">{t("footer.rights")}</p>
        </PageContainer>
      </footer>
    </div>
  );
}
