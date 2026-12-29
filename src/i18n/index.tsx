import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { LocalizedText } from "../types/mod";

export type Language = "en" | "fi";

const messages: Record<Language, Record<string, string>> = {
  en: {
    "nav.mods": "Mods",
    "nav.downloads": "Downloads",
    "nav.changelog": "Changelog",
    "nav.about": "About",
    "nav.support": "Support",
    "nav.register": "Register",
    "header.browseMods": "Browse Mods",
    "menu.open": "Menu",
    "menu.close": "Close",
    "footer.tagline": "Original Minecraft mods built around exploration, technology, and rewarding progression.",
    "footer.rights": "© 2026 Villager's Mods.",
    "github": "GitHub ↗",
    "home.eyebrow": "Villager's Mods",
    "home.titleA": "Minecraft,",
    "home.titleB": "modded my way.",
    "home.lead": "Explore tools, dimensions, technology, and gameplay additions from Villager's Mods.",
    "home.browseMods": "Browse mods",
    "home.downloads": "Downloads",
    "home.minecraft": "Minecraft",
    "featured.eyebrow": "Featured",
    "featured.title": "Pick your next world-changing mod",
    "featured.body": "Focused additions that fit into survival play without losing their own personality.",
    "tech.eyebrow": "Technology",
    "tech.title": "Machines with a sense of place",
    "tech.body": "Compact automation, readable systems, and factories that feel at home in your world.",
    "tech.cta": "Explore Dimensional Machines →",
    "explore.eyebrow": "Exploration",
    "explore.title": "Beyond familiar horizons",
    "explore.body": "Discover hand-shaped dimensions, strange landmarks, and reasons to travel farther.",
    "explore.cta": "Enter Emerald Frontiers →",
    "latest.eyebrow": "Latest releases",
    "latest.title": "Fresh from the workbench",
    "mods.eyebrow": "Mod catalogue",
    "mods.title": "Mods built for the long haul",
    "mods.body": "Search every Villager's Mods project and find the exact Minecraft and loader version you need.",
    "filter.search": "Search",
    "filter.searchPlaceholder": "Mod name…",
    "filter.all": "All",
    "filter.version": "Version",
    "filter.loader": "Loader",
    "filter.category": "Category",
    "cat.Technology": "Technology",
    "cat.Mining": "Mining",
    "cat.Equipment": "Equipment",
    "cat.Automation": "Automation",
    "cat.Dimensions": "Dimensions",
    "cat.Exploration": "Exploration",
    "cat.Creatures": "Creatures",
    "cat.Bosses": "Bosses",
    "cat.Combat": "Combat",
    "mods.none": "No mods match those filters.",
    "card.viewMod": "View mod →",
    "mod.download": "Download v{version}",
    "mod.github": "GitHub ↗",
    "overview.eyebrow": "Overview",
    "overview.title": "Built to belong in your world",
    "compat.eyebrow": "Compatibility",
    "compat.title": "Know before you install",
    "compat.install": "Installation:",
    "compat.note": "Download the .mcaddon file and open it to import the add-on into Minecraft. Create a new world, then activate the add-on in that world's Behavior Packs and Resource Packs settings.",
    "downloads.eyebrow": "Downloads",
    "downloads.title": "Every available release",
    "downloads.body": "Older releases remain available so established worlds are never stranded.",
    "gallery.eyebrow": "Gallery",
    "gallery.title": "Mod images",
    "gallery.body": "See the creatures and bosses included with this add-on.",
    "related.eyebrow": "Related",
    "related.title": "Keep exploring",
    "dl.eyebrow": "Release archive",
    "dl.title": "Downloads",
    "dl.body": "Choose a release that exactly matches your Minecraft version and mod loader.",
    "dl.mod": "Mod",
    "dl.releaseType": "Release type",
    "type.stable": "stable",
    "type.beta": "beta",
    "log.eyebrow": "Development log",
    "log.title": "Changelog",
    "notfound.title": "This chunk isn’t loaded",
    "notfound.body": "The page may have moved, or the portal coordinates are wrong.",
    "notfound.home": "Return home",
    "about.eyebrow": "About Villager's Mods",
    "about.title": "One creator. Many ways to reshape Minecraft.",
    "about.body": "Villager's Mods is home to Minecraft additions shaped around a simple question: what would make the next survival world more surprising, more expressive, or more rewarding?",
    "about.more": "The result is a growing collection spanning machines, equipment, dimensions, and exploration—made to be understandable in play and dependable in a real modpack.",
    "support.eyebrow": "Support",
    "support.title": "Let’s get your world running again",
    "support.body": "Before reporting an issue, confirm that Minecraft, the mod, and your loader are all on matching versions.",
    "support.bugTitle": "Report a bug",
    "support.bugBody": "Include the mod version, Minecraft version, loader, a short reproduction, and the complete crash log.",
    "support.bugCta": "Open GitHub Issues ↗",
    "support.helpTitle": "Installation help",
    "support.helpBody": "Check the download archive for the correct combination, then ensure dependencies are present in the same mods folder.",
    "support.helpCta": "Review downloads →",
    "support.callout": "Crash logs can contain useful environment details. Remove personal paths or server addresses before sharing them publicly.",
    "release.download": "Download ↓",
    "badge.minecraft": "Minecraft",
    "register.eyebrow": "Join Villager's Mods",
    "register.title": "Create your account",
    "register.body": "Register to follow releases, track mods you care about, and join the community.",
    "register.username": "Username",
    "register.email": "Email",
    "register.password": "Password (min. 8 characters)",
    "register.confirmPassword": "Confirm password",
    "register.terms": "I agree to the terms of service and the privacy policy.",
    "register.submit": "Register",
    "register.submitted": "Thanks! This is a UI preview — account creation comes with the backend.",
    "register.note": "This page is currently a UI preview; no data is sent or stored.",
  },
  fi: {
    "nav.mods": "Modit",
    "nav.downloads": "Lataukset",
    "nav.changelog": "Muutosloki",
    "nav.about": "Tietoa",
    "nav.support": "Tuki",
    "nav.register": "Rekisteröidy",
    "header.browseMods": "Selaa modeja",
    "menu.open": "Valikko",
    "menu.close": "Sulje",
    "footer.tagline": "Alkuperäisiä Minecraft-modeja — tutkimus, teknologia ja palkitseva kehitys keskiössä.",
    "footer.rights": "© 2026 Villager's Mods.",
    "github": "GitHub ↗",
    "home.eyebrow": "Villager's Mods",
    "home.titleA": "Minecraft,",
    "home.titleB": "modattuna omaan tyyliini.",
    "home.lead": "Tutustu Villager's Modsin työkaluihin, ulottuvuuksiin, teknologiaan ja pelattavuuden lisäyksiin.",
    "home.browseMods": "Selaa modeja",
    "home.downloads": "Lataukset",
    "home.minecraft": "Minecraft",
    "featured.eyebrow": "Suosituimmat",
    "featured.title": "Valitse seuraava, maailman muuttava modisi",
    "featured.body": "Tarkkaan hahmotetut lisäykset, jotka sopivat selviytymispeliin menettämättä omaa persoonaa.",
    "tech.eyebrow": "Teknologia",
    "tech.title": "Koneet, joilla on oma paikkansa",
    "tech.body": "Kompaktia automaatiota, selkeitä järjestelmiä ja tehtaita, jotka sopivat maailmaasi.",
    "tech.cta": "Tutustu Dimensional Machinesiin →",
    "explore.eyebrow": "Tutkimus",
    "explore.title": "Tutuntompien horisonttien takana",
    "explore.body": "Löydä käsinsuunniteltuja ulottuvuuksia, outoja maisemia ja syitä matkustaa kauemmas.",
    "explore.cta": "Astu Emerald Frontiersiin →",
    "latest.eyebrow": "Uusimmat julkaisut",
    "latest.title": "Tuoreelta työpöydältä",
    "mods.eyebrow": "Modikkailu",
    "mods.title": "Modeja, jotka kestävät pitkälle",
    "mods.body": "Etsi kaikkia Villager's Modsin projekteja ja löydä täsmälleen tarvitsemasi Minecraft- ja loaderiversiot.",
    "filter.search": "Haku",
    "filter.searchPlaceholder": "Modin nimi…",
    "filter.all": "Kaikki",
    "filter.version": "Versio",
    "filter.loader": "Loader",
    "filter.category": "Kategoria",
    "cat.Technology": "Teknologia",
    "cat.Mining": "Kaivannus",
    "cat.Equipment": "Varusteet",
    "cat.Automation": "Automaatio",
    "cat.Dimensions": "Ulottuvuudet",
    "cat.Exploration": "Tutkimus",
    "cat.Creatures": "Eläimet",
    "cat.Bosses": "Pomot",
    "cat.Combat": "Taistelu",
    "mods.none": "Ei modeja, jotka täyttävät suodattimet.",
    "card.viewMod": "Näytä mod →",
    "mod.download": "Lataa v{version}",
    "mod.github": "GitHub ↗",
    "overview.eyebrow": "Yleiskuva",
    "overview.title": "Rakennettu kuulumaan maailmaasi",
    "compat.eyebrow": "Yhteensopivuus",
    "compat.title": "Tie ennen asennusta",
    "compat.install": "Asennus:",
    "compat.note": "Lataa .mcaddon-tiedosto ja avaa se, jotta lisäosa tuodaan Minecraftiin. Luo uusi maailma ja ota lisäosa käyttöön maailman Behavior Packs- ja Resource Packs -asetuksissa.",
    "downloads.eyebrow": "Lataukset",
    "downloads.title": "Kaikki saatavilla olevat julkaisut",
    "downloads.body": "Vanhemmat julkaisut pysyvät saatavilla, jotta vanhoja maailmoja ei jää tukematta.",
    "gallery.eyebrow": "Galleria",
    "gallery.title": "Modin kuvat",
    "gallery.body": "Tutustu lisäosan eläimiin ja pomoihin.",
    "related.eyebrow": "Samankaltaisia",
    "related.title": "Jatka tutkimista",
    "dl.eyebrow": "Julkaisuarkisto",
    "dl.title": "Lataukset",
    "dl.body": "Valitse julkaisu, joka vastaa täsmälleen Minecraft-versioasi ja mod-loaderia.",
    "dl.mod": "Mod",
    "dl.releaseType": "Julkaisutyyppi",
    "type.stable": "vakaa",
    "type.beta": "beta",
    "log.eyebrow": "Kehityspäiväkirja",
    "log.title": "Muutosloki",
    "notfound.title": "Tätä chunkia ei ole ladattu",
    "notfound.body": "Sivu on saattanut siirtyä tai portin koordinaatit ovat väärin.",
    "notfound.home": "Palaa etusivulle",
    "about.eyebrow": "Tietoa Villager's Modsista",
    "about.title": "Yksi tekijä. Monia tapoja uudelleenmuokata Minecraftia.",
    "about.body": "Villager's Mods on Minecraft-modien koti. Jokainen projekti alkaa yksinkertaisesta kysymyksestä: mikä tekisi seuraavasta selviytymismaailmasta yllättävämmän, ilmaisevamman tai palkitsevamman?",
    "about.more": "Tuloksena on kasvava kokoelma, joka kattaa koneita, varusteita, ulottuvuuksia ja tutkimusta — suunniteltu ymmärrettäväksi pelissä ja luotettavaksi oikeassa mod-packissa.",
    "support.eyebrow": "Tuki",
    "support.title": "Asetetaan maailmasi taas toimimaan",
    "support.body": "Ennen vikailmoitusta varmista, että Minecraft, mod ja loader ovat kaikki yhdenmukaisilla versioilla.",
    "support.bugTitle": "Ilmoita bugista",
    "support.bugBody": "Sisältä modin version, Minecraft-version, loaderin, lyhyen toistotavan ja täyden kaatumislokin.",
    "support.bugCta": "Avaa GitHub Issues ↗",
    "support.helpTitle": "Asennusapu",
    "support.helpBody": "Tarkista latausarkistosta oikea yhdistelmä ja varmista, että riippuvuudet ovat samassa mods-kansiossa.",
    "support.helpCta": "Tarkista lataukset →",
    "support.callout": "Kaatumislokeissa voi olla hyödyllisiä ympäristötietoja. Poista henkilökohtaiset polut ja palvelimen osoitteet ennen julkista jakamista.",
    "release.download": "Lataa ↓",
    "badge.minecraft": "Minecraft",
    "register.eyebrow": "Liity Villager's Modsiin",
    "register.title": "Luo käyttäjätilisi",
    "register.body": "Rekisteröidy seurataksesi julkaisuja ja kiinnostavia modeja sekä liittyäksesi yhteisöön.",
    "register.username": "Käyttäjänimi",
    "register.email": "Sähköposti",
    "register.password": "Salasana (vähintään 8 merkkiä)",
    "register.confirmPassword": "Vahvista salasana",
    "register.terms": "Hyväksyn käyttöehdot ja tietosuojaselitteen.",
    "register.submit": "Rekisteröidy",
    "register.submitted": "Kiitos! Tämä on vain käyttöliittymäesikatselu — tilitoiminto tulee myöhemmin.",
    "register.note": "Tämä sivu on tällä hetkellä käyttöliittymäesikatselu; tietoa ei lähetetä tai tallenneta.",
  },
};

type I18nValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string, vars?: Record<string, string>) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

function detectLanguage(): Language {
  if (typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("fi")) {
    return "fi";
  }
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem("villagers-mods-lang");
      if (stored === "en" || stored === "fi") return stored;
    } catch {
      /* storage unavailable */
    }
    return detectLanguage();
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("villagers-mods-lang", lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang,
      t: (key, vars) => {
        let text = messages[lang][key] ?? messages.en[key] ?? key;
        if (vars) {
          for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, v);
        }
        return text;
      },
    }),
    [lang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within a LanguageProvider");
  return ctx;
}

/** Resolves LocalizedText fields (mod data) into the active language. */
export function useText() {
  const { lang } = useI18n();
  return (text: LocalizedText) => text[lang];
}
