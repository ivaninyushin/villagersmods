import type { Mod } from "../types/mod";
import crocodile from "../assets/mods/new-mobs/new-mobs-crocodile.png";
import bloop from "../assets/mods/new-mobs/new-mobs-bloop.png";
import eagle from "../assets/mods/new-mobs/new-mobs-eagle.png";
import giraffe from "../assets/mods/new-mobs/new-mobs-giraffe.png";
import lion from "../assets/mods/new-mobs/new-mobs-lion.png";
import snake from "../assets/mods/new-mobs/new-mobs-snake.png";
import tiger from "../assets/mods/new-mobs/new-mobs-tiger.png";
import zebra from "../assets/mods/new-mobs/new-mobs-zebra.png";
import rubyIcon from "../assets/mods/ruby-items/ruby-items-pack-icon.png";
import redstoneBosses from "../assets/mods/redstone-mutant-bosses.png";

const L = (en: string, fi: string) => ({ en, fi });

export const mods: Mod[] = [
  {
    slug: "new-mobs",
    name: "New Mobs",
    tagline: L("Eight new creatures bring the wild side of Minecraft Bedrock to life.", "Kahdeksan uutta eläintä herättävät Minecraft Bedrockin luonnon eloon."),
    shortDescription: L("Crocodiles, big cats, savanna wildlife, snakes, eagles, and the giant BLOOP sea monster.", "Krokotiileja, suurkissoja, savannin eläimiä, käärmeitä, kotkia ja jättimäinen BLOOP-merihirviö."),
    description: L("New Mobs fills jungles, savannas, skies, and oceans with eight custom creatures. Meet crocodiles, zebras, tigers, lions, snakes, giraffes, eagles, and the enormous BLOOP—each with its own model, behavior, sounds, spawn rules, and loot.", "New Mobs täyttää viidakot, savannit, taivaan ja meret kahdeksalla omalla eläimellä. Tapaa krokotiileja, seeproja, tiikereitä, leijonia, käärmeitä, kirahveja, kotkia ja valtava BLOOP—jokaisella on oma malli, käyttäytyminen, äänet, syntymissäännöt ja saalis."),
    image: crocodile,
    categories: ["Creatures", "Exploration"],
    minecraftVersions: ["Bedrock 1.21.20+"],
    loaders: ["Bedrock"],
    latestVersion: "1.25.4",
    features: [
      L("Eight custom creatures", "Kahdeksan omaa eläintä"),
      L("Natural biome spawning", "Luonnollinen syntyminen biomeissa"),
      L("Unique animations and sounds", "Omat animaatiot ja äänet"),
      L("Custom behavior and loot", "Oma käyttäytyminen ja saalis"),
    ],
    screenshots: [
      { src: crocodile, alt: L("Crocodile in a lush Minecraft jungle", "Krokotiili vehreässä Minecraft-viidakossa") },
      { src: bloop, alt: L("The BLOOP sea monster underwater", "BLOOP-merihirviö veden alla") },
      { src: tiger, alt: L("Tiger standing in jungle terrain", "Tiikeri viidakkomaastossa") },
      { src: lion, alt: L("Lion seen from above in tall grass", "Leijona ylhäältä kuvattuna pitkässä ruohossa") },
      { src: giraffe, alt: L("Giraffe in a Minecraft savanna", "Kirahvi Minecraft-savannilla") },
      { src: zebra, alt: L("A group of zebras in tall grass", "Seepraryhmä pitkässä ruohossa") },
      { src: snake, alt: L("Bright green snake hiding in grass", "Kirkkaanvihreä käärme piilossa ruohossa") },
      { src: eagle, alt: L("Eagle flying high in the sky", "Kotka lentämässä korkealla taivaalla") },
    ],
    releases: [
      {
        version: "1.25.4",
        minecraftVersion: "Bedrock 1.21.20+",
        loader: "Bedrock",
        releaseType: "stable",
        releaseDate: "2026-09-20",
        downloadUrl: "/downloads/new-mobs-bedrock-1.25.4.mcaddon",
        changelog: [L("First public release", "Ensimmäinen julkinen julkaisu"), L("Eight creatures with custom models, sounds, spawning, and behavior", "Kahdeksan eläintä omilla malleilla, äänillä, syntymisellä ja käyttäytymisellä")],
      },
    ],
  },
  {
    slug: "ruby-items",
    name: "Ruby Items",
    tagline: L("Mine ruby ore and forge a complete new equipment tier.", "Louhi rubiinimalmia ja valmista kokonainen uusi varustetaso."),
    shortDescription: L("Ruby ore, tools, weapons, armor, storage blocks, and crafting recipes for Minecraft Bedrock.", "Rubiinimalmia, työkaluja, aseita, haarniskoja, säilytyslohkoja ja reseptejä Minecraft Bedrockiin."),
    description: L("Ruby Items adds ruby and deepslate ruby ore alongside a full equipment set: sword, spear, pickaxe, axe, shovel, hoe, armor, and a ruby storage block. Every item includes original ruby-colored pixel art and dedicated crafting recipes.", "Ruby Items lisää rubiini- ja syvärubiinimalmin sekä täydellisen varustesetin: miekan, keihään, hakun, kirveen, lapion, kuokan, haarniskan ja rubiinisäilytyslohkon. Jokaisella esineellä on oma rubiininvärinen pikseligrafiikka ja valmistusresepti."),
    image: rubyIcon,
    categories: ["Mining", "Equipment"],
    minecraftVersions: ["Bedrock 1.21.130+"],
    loaders: ["Bedrock"],
    latestVersion: "1.1.35",
    features: [
      L("Ruby and deepslate ruby ore", "Rubiini- ja syvärubiinimalmi"),
      L("Complete tool and weapon set", "Täysi työkalu- ja asesetti"),
      L("Full ruby armor set", "Täysi rubiinihaarniska"),
      L("Storage block and recipes", "Säilytyslohko ja reseptit"),
    ],
    releases: [
      {
        version: "1.1.35",
        minecraftVersion: "Bedrock 1.21.130+",
        loader: "Bedrock",
        releaseType: "stable",
        releaseDate: "2026-08-30",
        downloadUrl: "/downloads/ruby-items-bedrock-1.1.35.mcaddon",
        changelog: [L("Ruby equipment release", "Rubiinivarusteiden julkaisu"), L("Added ores, tools, weapons, armor, storage block, and recipes", "Lisätty malmit, työkalut, aseet, haarniska, säilytyslohko ja reseptit")],
      },
    ],
  },
  {
    slug: "redstone-mutant-bosses",
    name: "Redstone Mutant Bosses",
    tagline: L("Challenge three powerful bosses, from the Mutant to the Wither Storm.", "Kohtaa kolme voimakasta pomoa mutantista Wither Stormiin."),
    shortDescription: L("Battle the Mutant, Redstone Golem, and two stages of the Wither Storm.", "Taistele mutanttia, Redstone Golemia ja Wither Stormin kahta vaihetta vastaan."),
    description: L("Redstone Mutant Bosses brings major encounters to Minecraft Bedrock: face the Mutant, summon the Redstone Golem, and awaken the Wither Storm as it grows through two stages. The Mutant drops green hands that grant Strength when used. FLY gear makes nearby mobs within 10 blocks teleport upward and then fall. The add-on also includes a redstone cannon, boss rewards, custom animations, and sounds.", "Redstone Mutant Bosses tuo Minecraft Bedrockiin suuria taisteluita: kohtaa mutantti, kutsu Redstone Golem ja herätä Wither Storm, joka kasvaa kahden vaiheen kautta. Mutantti pudottaa vihreät kädet, jotka antavat käytettäessä Voima-tehosteen. FLY-varusteet teleportoivat 10 lohkon säteellä olevat mobit ylös, minkä jälkeen ne putoavat. Lisäosa sisältää myös redstone-tykin, pomopalkintoja, omia animaatioita ja ääniä."),
    image: redstoneBosses,
    categories: ["Bosses", "Combat"],
    minecraftVersions: ["Bedrock 1.26.60+"],
    loaders: ["Bedrock"],
    latestVersion: "1.18.0",
    features: [
      L("Mutant boss encounter", "Mutanttipomon kohtaaminen"),
      L("Green hands dropped by the Mutant grant Strength", "Mutantin pudottamat vihreät kädet antavat Voima-tehosteen"),
      L("Summonable Redstone Golem", "Kutsuttava Redstone Golem"),
      L("Wither Storm with two stages", "Kaksivaiheinen Wither Storm"),
      L("FLY gear lifts nearby mobs within 10 blocks, then drops them", "FLY-varusteet nostavat lähellä olevat mobit ylös 10 lohkon säteellä ja pudottavat ne"),
    ],
    screenshots: [
      { src: redstoneBosses, alt: L("The Mutant and Redstone Golem face the Wither Storm in a ruined Minecraft world", "Mutantti ja Redstone Golem kohtaavat Wither Stormin raunioituneessa Minecraft-maailmassa") },
    ],
    releases: [
      {
        version: "1.18.0",
        minecraftVersion: "Bedrock 1.26.60+",
        loader: "Bedrock",
        releaseType: "stable",
        downloadUrl: "/downloads/redstone-mutant-bosses-1.18.0.mcaddon",
        changelog: [L("Adds the Mutant, Redstone Golem, and two Wither Storm stages", "Lisää mutantin, Redstone Golemin ja Wither Stormin kaksi vaihetta"), L("Includes boss rewards, redstone cannon, and FLY equipment", "Sisältää pomopalkinnot, redstone-tykin ja FLY-varusteet")],
      },
    ],
  },
];

export const allReleases = mods.flatMap((mod) => mod.releases.map((release) => ({ mod, release }))).sort((a, b) => (b.release.releaseDate ?? "").localeCompare(a.release.releaseDate ?? ""));
