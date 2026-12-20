import type { T } from "@/lib/i18n";

/**
 * All site copy lives here, in English, Swedish and German.
 * Edit this file to add a hackathon, change a number or reword a line.
 */

export const links = {
  instagramMain: "https://www.instagram.com/mrq.jpg/",
  instagramSecond: "https://www.instagram.com/quintus_insta/",
  linkedin: "https://www.linkedin.com/in/quentinfeinaeugle/",
  github: "https://github.com/quentinbuilds",
  email: "quentinfeinaeugle@gmail.com",
  photography: "https://www.shotbyquentin.com/",
  viralense: "https://viralense.com/",
  // Cal.com link in the form "username/event-slug". Set NEXT_PUBLIC_CAL_LINK on Vercel to override.
  cal: process.env.NEXT_PUBLIC_CAL_LINK || "quentinbuilds/chat",
};

export const ui = {
  nav: {
    work: { en: "Work", sv: "Arbete", de: "Arbeit" },
    about: { en: "About", sv: "Om mig", de: "Über mich" },
    hackathons: { en: "Hackathons", sv: "Hackathons", de: "Hackathons" },
    playbook: { en: "Playbook", sv: "Playbook", de: "Playbook" },
    book: { en: "Chat with me", sv: "Prata med mig", de: "Sprich mit mir" },
  },
  hero: {
    kicker: { en: "KM 0 · Lund, Sweden", sv: "KM 0 · Lund, Sverige", de: "KM 0 · Lund, Schweden" },
    hey: { en: "Hey, I'm", sv: "Hej, jag är", de: "Hey, ich bin" },
    line: {
      en: "I build things. An agency that makes content go viral, an app that fixes boring presentations, and a new project at every hackathon I can get into.",
      sv: "Jag bygger saker. En byrå som får innehåll att gå viralt, en app som fixar tråkiga presentationer, och ett nytt projekt på varje hackathon jag kommer in på.",
      de: "Ich baue Dinge. Eine Agentur, die Content viral gehen lässt, eine App, die langweilige Präsentationen repariert, und ein neues Projekt auf jedem Hackathon, auf den ich komme.",
    },
    ctaPrimary: { en: "Chat with me", sv: "Prata med mig", de: "Sprich mit mir" },
    ctaSecondary: { en: "See the route", sv: "Se rutten", de: "Zur Route" },
    scroll: { en: "scroll to run", sv: "scrolla för att springa", de: "scrollen zum Laufen" },
    portraitAlt: { en: "ASCII portrait of Quentin", sv: "ASCII-porträtt av Quentin", de: "ASCII-Porträt von Quentin" },
  },
  sections: {
    building: { en: "Now building", sv: "Bygger nu", de: "Baue gerade" },
    buildingTitle: {
      en: "What I'm running with right now",
      sv: "Det jag springer med just nu",
      de: "Womit ich gerade unterwegs bin",
    },
    hackathons: { en: "Hackathon log", sv: "Hackathon-logg", de: "Hackathon-Log" },
    hackathonsTitle: {
      en: "48 hours, no sleep, ship it",
      sv: "48 timmar, ingen sömn, skeppa det",
      de: "48 Stunden, kein Schlaf, ship it",
    },
    audience: { en: "Audience I built", sv: "Publik jag byggt", de: "Reichweite, die ich aufgebaut habe" },
    audienceTitle: {
      en: "I know how to get attention. That's the job.",
      sv: "Jag vet hur man får uppmärksamhet. Det är jobbet.",
      de: "Ich weiß, wie man Aufmerksamkeit bekommt. Das ist der Job.",
    },
    roots: { en: "Early kilometres", sv: "Tidiga kilometer", de: "Erste Kilometer" },
    rootsTitle: { en: "Where it started", sv: "Där det började", de: "Wo es angefangen hat" },
    playbook: { en: "Free playbook", sv: "Gratis playbook", de: "Kostenloses Playbook" },
    playbookTitle: {
      en: "Steal what works for me",
      sv: "Ta det som funkar för mig",
      de: "Klau, was bei mir funktioniert",
    },
    lens: { en: "Lens", sv: "Lins", de: "Linse" },
    lensTitle: {
      en: "I also shoot. Available light, blue hour, anywhere.",
      sv: "Jag fotograferar också. Tillgängligt ljus, blå timmen, var som helst.",
      de: "Ich fotografiere auch. Available Light, blaue Stunde, überall.",
    },
    lensCta: { en: "See the photography", sv: "Se fotografierna", de: "Zur Fotografie" },
    note: { en: "A note from Q", sv: "Ett brev från Q", de: "Ein Brief von Q" },
    finish: { en: "Finish line", sv: "Mållinje", de: "Ziellinie" },
    finishTitle: {
      en: "Building something? Investing in something? Let's talk.",
      sv: "Bygger du något? Investerar du i något? Hör av dig.",
      de: "Du baust etwas? Du investierst in etwas? Lass uns reden.",
    },
    finishBody: {
      en: "One call, no pitch deck needed. Clients, investors, builders and the curious are all welcome. I reply within 24 hours.",
      sv: "Ett samtal, ingen pitchdeck behövs. Kunder, investerare, byggare och nyfikna är alla välkomna. Jag svarar inom 24 timmar.",
      de: "Ein Call, kein Pitch Deck nötig. Kunden, Investoren, Builder und Neugierige sind willkommen. Ich antworte innerhalb von 24 Stunden.",
    },
  },
  soon: { en: "Dropping soon", sv: "Kommer snart", de: "Kommt bald" },
  visit: { en: "Visit", sv: "Besök", de: "Ansehen" },
  role: { en: "Role", sv: "Roll", de: "Rolle" },
  result: { en: "Result", sv: "Resultat", de: "Ergebnis" },
  footer: {
    status: {
      en: "Status: building. Replies within 24h.",
      sv: "Status: bygger. Svarar inom 24 h.",
      de: "Status: am Bauen. Antwort innerhalb von 24 h.",
    },
    signoff: { en: "Mr.Q out", sv: "Mr.Q out", de: "Mr.Q out" },
  },
  book: {
    kicker: { en: "Book a call", sv: "Boka ett samtal", de: "Call buchen" },
    title: { en: "Chat with me", sv: "Prata med mig", de: "Sprich mit mir" },
    body: {
      en: "Pick a time that works. Tell me what you're building, what you need, or what you'd like to invest in, and we'll take it from there.",
      sv: "Välj en tid som passar. Berätta vad du bygger, vad du behöver eller vad du vill investera i, så tar vi det därifrån.",
      de: "Such dir eine Zeit aus. Erzähl mir, was du baust, was du brauchst oder worin du investieren willst, und wir machen von da aus weiter.",
    },
    facts: [
      { en: "30 minutes, video call", sv: "30 minuter, videosamtal", de: "30 Minuten, Videocall" },
      { en: "Times shown in your time zone", sv: "Tider visas i din tidszon", de: "Zeiten in deiner Zeitzone" },
      { en: "Based in Lund, Sweden (CET)", sv: "Baserad i Lund (CET)", de: "Sitz in Lund, Schweden (MEZ)" },
    ],
    fallback: {
      en: "Calendar not loading? Email me at",
      sv: "Laddar inte kalendern? Mejla mig på",
      de: "Kalender lädt nicht? Schreib mir an",
    },
    back: { en: "Back to the route", sv: "Tillbaka till rutten", de: "Zurück zur Route" },
  },
} satisfies Record<string, unknown>;

export type Project = {
  km: string;
  name: string;
  role: T;
  since: string;
  blurb: T;
  figure: "reel" | "slides" | "runner" | "companion";
  href?: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    km: "KM 1",
    name: "Viralense",
    role: { en: "Founder", sv: "Grundare", de: "Gründer" },
    since: "2026",
    figure: "reel",
    href: "https://viralense.com/",
    tags: ["Short-form content", "AI automation", "Websites"],
    blurb: {
      en: "A content and AI automation agency. We plan, shoot and cut short-form video that brings businesses real leads and bookings, then automate the boring parts around it.",
      sv: "En byrå för innehåll och AI-automation. Vi planerar, filmar och klipper kortvideo som ger företag riktiga leads och bokningar, och automatiserar det tråkiga runt omkring.",
      de: "Eine Agentur für Content und KI-Automatisierung. Wir planen, drehen und schneiden Kurzvideos, die Unternehmen echte Leads und Buchungen bringen, und automatisieren den langweiligen Rest.",
    },
  },
  {
    km: "KM 2",
    name: "Paradeq",
    role: { en: "Co-founder", sv: "Medgrundare", de: "Mitgründer" },
    since: "2026",
    figure: "slides",
    tags: ["MVP live", "AI", "EdTech"],
    blurb: {
      en: "Presentations that don't lose the room. The audience scans a QR code, follows the slides on their own phone at their own pace, and gets AI explanations of hard slides. The presenter gets real feedback afterwards.",
      sv: "Presentationer som inte tappar publiken. Publiken skannar en QR-kod, följer bilderna i sin egen mobil i sin egen takt och får AI-förklaringar av svåra bilder. Talaren får riktig feedback efteråt.",
      de: "Präsentationen, die den Raum nicht verlieren. Das Publikum scannt einen QR-Code, folgt den Folien im eigenen Tempo auf dem Handy und bekommt KI-Erklärungen zu schwierigen Folien. Der Vortragende bekommt danach echtes Feedback.",
    },
  },
  {
    km: "KM 3",
    name: "Kilometer Studios",
    role: { en: "Business Development & Sales", sv: "Affärsutveckling & försäljning", de: "Business Development & Sales" },
    since: "2026",
    figure: "runner",
    tags: ["Run-commute bags", "Community", "Events"],
    blurb: {
      en: "Bags for people who run to work. I open retail and distributor doors and host the runs: Sunrise & Run at The Drop Malmö pulled 100+ founders and VCs into a 5K, a sauna and a cold plunge.",
      sv: "Väskor för folk som springer till jobbet. Jag öppnar dörrar till butiker och distributörer och arrangerar löpningarna: Sunrise & Run på The Drop Malmö samlade 100+ grundare och VC:s till 5 km, bastu och kallbad.",
      de: "Taschen für Leute, die zur Arbeit laufen. Ich öffne Türen zu Händlern und Distributoren und organisiere die Läufe: Sunrise & Run bei The Drop Malmö brachte 100+ Gründer und VCs zu 5 km, Sauna und Eisbad.",
    },
  },
  {
    km: "KM 4",
    name: "Hintora",
    role: { en: "Sales & Marketing", sv: "Försäljning & marknadsföring", de: "Sales & Marketing" },
    since: "2026",
    figure: "companion",
    tags: ["AI companion", "Started at a hackathon"],
    blurb: {
      en: "A visual AI companion that lives on your screen and teaches you any software, step by step. It started as my very first hackathon project. Now I help take it to market.",
      sv: "En visuell AI-kompanjon som bor på din skärm och lär dig vilken mjukvara som helst, steg för steg. Det började som mitt allra första hackathonprojekt. Nu hjälper jag till att ta det till marknaden.",
      de: "Ein visueller KI-Begleiter, der auf deinem Bildschirm wohnt und dir jede Software Schritt für Schritt beibringt. Es begann als mein allererstes Hackathon-Projekt. Jetzt bringe ich es mit an den Markt.",
    },
  },
];

export type Hackathon = {
  date: string;
  name: string;
  place: string;
  built: T;
  role?: T;
  result?: T;
  highlight?: boolean;
  easterEgg?: boolean;
};

/** Newest first. Add new ones at the top. */
export const hackathons: Hackathon[] = [
  {
    date: "Nov 2026",
    name: "Junction 2026",
    place: "Espoo, Finland",
    built: {
      en: "A robotic arm that spots faulty parts on a production line and sorts them out, built on the Intel track with three builders from Romania. Europe's biggest hackathon: 2,000+ builders picked from 4,500 applications.",
      sv: "En robotarm som hittar felaktiga delar på ett löpande band och sorterar bort dem, byggd i Intel-spåret med tre byggare från Rumänien. Europas största hackathon: 2 000+ byggare utvalda bland 4 500 ansökningar.",
      de: "Ein Roboterarm, der fehlerhafte Teile am Fließband erkennt und aussortiert, gebaut im Intel-Track mit drei Buildern aus Rumänien. Europas größter Hackathon: 2.000+ Builder aus 4.500 Bewerbungen.",
    },
    role: { en: "Hackathon Hub ambassador for Sweden", sv: "Hackathon Hub-ambassadör för Sverige", de: "Hackathon-Hub-Botschafter für Schweden" },
    highlight: true,
  },
  {
    date: "Nov 2026",
    name: "Explore IDEA Lab",
    place: "Copenhagen School of Entrepreneurship",
    built: {
      en: "Two days testing Paradeq with students from CBS, DTU, KU, AAU and ITU, then pitching to the universities' incubators.",
      sv: "Två dagar där vi testade Paradeq med studenter från CBS, DTU, KU, AAU och ITU och sedan pitchade för universitetens inkubatorer.",
      de: "Zwei Tage, in denen wir Paradeq mit Studierenden von CBS, DTU, KU, AAU und ITU getestet und vor den Inkubatoren der Unis gepitcht haben.",
    },
  },
  {
    date: "Oct 2026",
    name: "Hack to Market by 21Moons",
    place: "Sweden",
    built: {
      en: "Signed up at 9 AM the same morning. Built Paradeck: slides on every phone, AI summaries, and voice tracking that turns the slides for the presenter. It became Paradeq.",
      sv: "Anmälde mig klockan 9 samma morgon. Byggde Paradeck: bilderna i varje mobil, AI-sammanfattningar och röststyrning som byter bild åt talaren. Det blev Paradeq.",
      de: "Am selben Morgen um 9 Uhr angemeldet. Gebaut: Paradeck, Folien auf jedem Handy, KI-Zusammenfassungen und Sprachsteuerung, die für den Vortragenden umblättert. Daraus wurde Paradeq.",
    },
    result: { en: "Became a startup", sv: "Blev ett startup", de: "Wurde ein Startup" },
    highlight: true,
  },
  {
    date: "Sep 2026",
    name: "AI Game Console Hackathon by Milo AI",
    place: "Copenhagen, Denmark",
    built: {
      en: "Brokémon: a funny retro remake of Pokémon on the Arduino UNO Q, with a 16×16 tile world, meme sounds and NPCs worth talking to. My first hardware hackathon.",
      sv: "Brokémon: en rolig retroversion av Pokémon på Arduino UNO Q, med en 16×16-tilevärld, meme-ljud och NPC:er värda att prata med. Mitt första hårdvaruhackathon.",
      de: "Brokémon: ein lustiges Retro-Remake von Pokémon auf dem Arduino UNO Q, mit 16×16-Kachelwelt, Meme-Sounds und NPCs, mit denen sich das Reden lohnt. Mein erster Hardware-Hackathon.",
    },
    role: { en: "World map, assets and UI", sv: "Världskarta, assets och UI", de: "Weltkarte, Assets und UI" },
    result: { en: "Runner-up, $1,000 prize", sv: "Tvåa, pris på 1 000 $", de: "Zweiter Platz, 1.000 $ Preis" },
    highlight: true,
    easterEgg: true,
  },
  {
    date: "2026",
    name: "iMessage Agent Hackathon",
    place: "",
    built: {
      en: "AI agents that live inside iMessage. Where I met the team I'd go on to build Brokémon with.",
      sv: "AI-agenter som bor i iMessage. Där träffade jag teamet jag sedan byggde Brokémon med.",
      de: "KI-Agenten, die in iMessage leben. Dort habe ich das Team getroffen, mit dem ich später Brokémon gebaut habe.",
    },
  },
  {
    date: "2026",
    name: "Hintora (online)",
    place: "Online",
    built: {
      en: "My first hackathon. We built a visual AI companion that lives on your screen and teaches you any software. It's now a real product, and I do its sales and marketing.",
      sv: "Mitt första hackathon. Vi byggde en visuell AI-kompanjon som bor på din skärm och lär dig vilken mjukvara som helst. Nu är det en riktig produkt, och jag sköter försäljning och marknadsföring.",
      de: "Mein erster Hackathon. Wir haben einen visuellen KI-Begleiter gebaut, der auf deinem Bildschirm lebt und dir jede Software beibringt. Heute ist es ein echtes Produkt, und ich mache Sales und Marketing.",
    },
    result: { en: "Became a product", sv: "Blev en produkt", de: "Wurde ein Produkt" },
  },
];

export const stats = [
  { value: 2100000, suffix: "", label: { en: "impressions on one LinkedIn post", sv: "visningar på ett LinkedIn-inlägg", de: "Impressionen auf einem LinkedIn-Post" } },
  { value: 1000000, suffix: "+", label: { en: "views on a single reel", sv: "visningar på en enda reel", de: "Views auf einem einzigen Reel" } },
  { value: 5000, suffix: "+", label: { en: "Instagram followers", sv: "följare på Instagram", de: "Follower auf Instagram" } },
  { value: 100, suffix: "+", label: { en: "founders and VCs at one run I hosted", sv: "grundare och VC:s på en löpning jag arrangerade", de: "Gründer und VCs bei einem Lauf, den ich organisiert habe" } },
];

export const roots = [
  {
    years: "2019–2021",
    name: "International Schools Film Festival",
    what: {
      en: "Founded and led a film festival for international schools. My first time building something from nothing: the website, the socials, the people.",
      sv: "Grundade och ledde en filmfestival för internationella skolor. Första gången jag byggde något från noll: webbplatsen, sociala medier, människorna.",
      de: "Ein Filmfestival für internationale Schulen gegründet und geleitet. Das erste Mal, dass ich etwas aus dem Nichts gebaut habe: Website, Socials, Leute.",
    },
  },
  {
    years: "2021",
    name: "Social media for coach David Ahamer",
    what: {
      en: "Ran the social media of a coach: content strategy, filming training sessions, editing. The first seed of what became Viralense.",
      sv: "Skötte sociala medier åt en coach: innehållsstrategi, filmning av träningspass, redigering. Det första fröet till det som blev Viralense.",
      de: "Social Media für einen Coach: Content-Strategie, Trainings filmen, schneiden. Der erste Samen für das, was Viralense wurde.",
    },
  },
  {
    years: "2021–2022",
    name: "marketmind",
    what: {
      en: "Market research in Vienna: watching how people actually buy, testing apps and running product interviews.",
      sv: "Marknadsundersökning i Wien: hur folk faktiskt köper, apptester och produktintervjuer.",
      de: "Marktforschung in Wien: beobachten, wie Menschen wirklich kaufen, Apps testen und Produktinterviews führen.",
    },
  },
  {
    years: "Now",
    name: "Lund University",
    what: {
      en: "BSc International Business. Studying the theory by day, testing it on real customers by night.",
      sv: "BSc International Business. Teorin på dagen, testad på riktiga kunder på kvällen.",
      de: "BSc International Business. Tagsüber die Theorie, abends der Test an echten Kunden.",
    },
  },
];

export const playbook = [
  {
    tag: "Content",
    title: { en: "The short-form playbook", sv: "Kortvideo-playbooken", de: "Das Short-Form-Playbook" },
    body: {
      en: "The hooks, formats and scripts Viralense uses to make reels that bring in customers, not just likes.",
      sv: "Hooks, format och manus som Viralense använder för reels som ger kunder, inte bara likes.",
      de: "Hooks, Formate und Skripte, mit denen Viralense Reels macht, die Kunden bringen, nicht nur Likes.",
    },
  },
  {
    tag: "AI",
    title: { en: "AI automation setups", sv: "AI-automationer", de: "KI-Automationen" },
    body: {
      en: "The exact tools, prompts and install steps behind the agency, so you can run them yourself.",
      sv: "De exakta verktygen, promptarna och installationsstegen bakom byrån, så att du kan köra dem själv.",
      de: "Die genauen Tools, Prompts und Installationsschritte hinter der Agentur, damit du sie selbst nutzen kannst.",
    },
  },
  {
    tag: "Hackathons",
    title: { en: "Hackathon field guide", sv: "Hackathon-guiden", de: "Hackathon-Guide" },
    body: {
      en: "How to find a team, pick a track and pitch something real in 48 hours.",
      sv: "Hur du hittar ett team, väljer spår och pitchar något på riktigt på 48 timmar.",
      de: "Wie du ein Team findest, einen Track wählst und in 48 Stunden etwas Echtes pitchst.",
    },
  },
  {
    tag: "Story",
    title: { en: "2.1M impressions from one post", sv: "2,1 miljoner visningar från ett inlägg", de: "2,1 Mio. Impressionen mit einem Post" },
    body: {
      en: "What went viral, why I think it worked, and what I'd do the same way again.",
      sv: "Vad som gick viralt, varför jag tror att det funkade och vad jag skulle göra likadant igen.",
      de: "Was viral ging, warum es meiner Meinung nach funktioniert hat und was ich wieder so machen würde.",
    },
  },
];

export const note: Record<"en" | "sv" | "de", string[]> = {
  en: [
    "I like building things more than talking about them. So I keep signing up for hackathons I'm not ready for, and I keep shipping anyway.",
    "Some of it sticks. Paradeq started as a 9 AM sign-up. Hintora started as my first hackathon. Viralense started as editing videos for a coach.",
    "By day I study International Business at Lund University. The rest of the time I'm building, running with founders, or out with a camera at blue hour.",
    "If you're building something, or backing people who do, I'd love to hear about it.",
  ],
  sv: [
    "Jag gillar att bygga saker mer än att prata om dem. Så jag fortsätter anmäla mig till hackathons jag inte är redo för, och skeppar ändå.",
    "En del fastnar. Paradeq började som en anmälan klockan 9. Hintora började som mitt första hackathon. Viralense började med att klippa videor åt en coach.",
    "På dagarna läser jag International Business på Lunds universitet. Resten av tiden bygger jag, springer med grundare eller är ute med kameran i blå timmen.",
    "Bygger du något, eller backar du folk som gör det? Då vill jag gärna höra om det.",
  ],
  de: [
    "Ich baue lieber Dinge, als über sie zu reden. Also melde ich mich weiter für Hackathons an, für die ich noch nicht bereit bin, und shippe trotzdem.",
    "Manches bleibt hängen. Paradeq begann als Anmeldung um 9 Uhr. Hintora war mein erster Hackathon. Viralense begann damit, Videos für einen Coach zu schneiden.",
    "Tagsüber studiere ich International Business an der Universität Lund. Den Rest der Zeit baue ich, laufe mit Gründern oder bin zur blauen Stunde mit der Kamera unterwegs.",
    "Wenn du etwas baust oder Leute unterstützt, die es tun, erzähl mir davon.",
  ],
};

export const pages = {
  work: {
    km: "KM 1",
    title: { en: "Work", sv: "Arbete", de: "Arbeit" },
    lead: {
      en: "Four things I'm building or growing right now: an agency, a startup, a running brand and an AI product.",
      sv: "Fyra saker jag bygger eller driver just nu: en byrå, ett startup, ett löparvarumärke och en AI-produkt.",
      de: "Vier Dinge, die ich gerade baue oder wachsen lasse: eine Agentur, ein Startup, eine Laufmarke und ein KI-Produkt.",
    },
    teaser: { en: "4 things I'm building", sv: "4 saker jag bygger", de: "4 Dinge, die ich baue" },
  },
  hackathons: {
    km: "KM 2",
    title: { en: "Hackathons", sv: "Hackathons", de: "Hackathons" },
    lead: {
      en: "Six hackathons, one prize, two products that kept going after the weekend.",
      sv: "Sex hackathons, ett pris, två produkter som levde vidare efter helgen.",
      de: "Sechs Hackathons, ein Preis, zwei Produkte, die nach dem Wochenende weiterliefen.",
    },
    teaser: { en: "6 hackathons · 1 prize", sv: "6 hackathons · 1 pris", de: "6 Hackathons · 1 Preis" },
  },
  playbook: {
    km: "KM 3",
    title: { en: "Playbook", sv: "Playbook", de: "Playbook" },
    lead: {
      en: "Free guides from my own work. Take what's useful.",
      sv: "Gratis guider från mitt eget arbete. Ta det som är användbart.",
      de: "Kostenlose Guides aus meiner eigenen Arbeit. Nimm, was dir hilft.",
    },
    teaser: { en: "Free guides, no email needed", sv: "Gratis guider, ingen mejl behövs", de: "Kostenlose Guides, ohne E-Mail" },
  },
  about: {
    km: "KM 4",
    title: { en: "About", sv: "Om mig", de: "Über mich" },
    lead: {
      en: "Where I started, the audience I built, and what I shoot when I'm not building.",
      sv: "Var jag började, publiken jag byggt och vad jag fotograferar när jag inte bygger.",
      de: "Wo ich angefangen habe, die Reichweite, die ich aufgebaut habe, und was ich fotografiere, wenn ich nicht baue.",
    },
    teaser: { en: "Story, reach, photos", sv: "Historia, räckvidd, foton", de: "Story, Reichweite, Fotos" },
  },
  book: {
    km: "KM 5",
    title: { en: "Chat with me", sv: "Prata med mig", de: "Sprich mit mir" },
    teaser: { en: "Finish line: book a call", sv: "Mållinje: boka ett samtal", de: "Ziellinie: Call buchen" },
  },
  routeTitle: {
    en: "Pick a stop on the route",
    sv: "Välj ett stopp på rutten",
    de: "Wähle einen Halt auf der Route",
  },
  routeHint: { en: "Scroll to run the route", sv: "Scrolla för att springa rutten", de: "Scrollen, um die Route zu laufen" },
  open: { en: "Open", sv: "Öppna", de: "Öffnen" },
};
