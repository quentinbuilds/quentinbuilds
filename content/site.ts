import type { T } from "@/lib/i18n";

/**
 * Every word on the site, in English, Swedish and German.
 * Change a line here and it changes everywhere it is used.
 */

export const links = {
  instagram: "https://www.instagram.com/mrq.jpg/",
  instagram2: "https://www.instagram.com/quintus_insta/",
  linkedin: "https://www.linkedin.com/in/quentinfeinaeugle/",
  github: "https://github.com/quentinbuilds",
  photography: "https://www.shotbyquentin.com/",
  viralense: "https://viralense.com/",
  email: "quentinfeinaeugle@gmail.com",
  /** Cal.com link such as "username/chat". Until it is set, the booking page offers email instead. */
  cal: process.env.NEXT_PUBLIC_CAL_LINK || "",
};

export const ui = {
  nav: {
    work: { en: "Work", sv: "Arbete", de: "Arbeit" },
    hackathons: { en: "Hackathons", sv: "Hackathon", de: "Hackathons" },
    playbook: { en: "Playbook", sv: "Playbook", de: "Playbook" },
    about: { en: "About", sv: "Om mig", de: "Über mich" },
    book: { en: "Chat with me", sv: "Prata med mig", de: "Sprich mit mir" },
  },
  menu: { en: "Menu", sv: "Meny", de: "Menü" },
  close: { en: "Close", sv: "Stäng", de: "Schließen" },
  skip: { en: "Skip to content", sv: "Hoppa till innehållet", de: "Zum Inhalt springen" },
  language: { en: "Language", sv: "Språk", de: "Sprache" },
  next: { en: "Next stop", sv: "Nästa stopp", de: "Nächster Halt" },
  out: { en: "Mr.Q out", sv: "Mr.Q out", de: "Mr.Q out" },
  status: { en: "Lund, Sweden. I reply within 24 hours.", sv: "Lund. Jag svarar inom 24 timmar.", de: "Lund, Schweden. Ich antworte innerhalb von 24 Stunden." },
} satisfies Record<string, T | Record<string, T>>;

export const home = {
  line: {
    en: "I run a content agency, co-founded an app for presentations, and build something new at every hackathon I get into. This site is a 5 km run through all of it.",
    sv: "Jag driver en contentbyrå, är med och bygger en app för presentationer och gör något nytt på varje hackathon. Den här sidan är en 5 km löprunda genom allt.",
    de: "Ich leite eine Content-Agentur, habe eine App für Präsentationen mitgegründet und baue auf jedem Hackathon etwas Neues. Diese Seite ist ein 5-km-Lauf durch all das.",
  } as T,
  start: { en: "Scroll to start running", sv: "Scrolla och spring", de: "Scrollen und loslaufen" } as T,
  stops: {
    viralense: {
      km: "1 km",
      title: "Viralense",
      body: {
        en: "My agency. We plan, film and edit short videos that bring businesses customers, and use AI to automate the busywork around them. One of my own LinkedIn posts reached 2.1 million impressions, and my reels have passed a million views.",
        sv: "Min byrå. Vi planerar, filmar och klipper korta videor som ger företag kunder, och automatiserar rutinjobbet runt omkring med AI. Ett av mina egna LinkedIn-inlägg fick 2,1 miljoner visningar, och mina reels har passerat en miljon.",
        de: "Meine Agentur. Wir planen, drehen und schneiden Kurzvideos, die Unternehmen Kunden bringen, und automatisieren die Routinearbeit drumherum mit KI. Einer meiner LinkedIn-Posts kam auf 2,1 Millionen Impressionen, meine Reels auf über eine Million Views.",
      } as T,
      more: { en: "See the work", sv: "Se arbetet", de: "Zur Arbeit" } as T,
    },
    paradeq: {
      km: "2 km",
      title: "Paradeq",
      body: {
        en: "Presentations people can keep up with. The audience scans a code, follows the slides on their own phones and gets the hard ones explained by AI. I co-founded it with Tomáš Dračka after a hackathon, and the first version is live.",
        sv: "Presentationer som publiken hänger med i. Man skannar en kod, följer bilderna i sin egen mobil och får de svåra förklarade av AI. Jag grundade det med Tomáš Dračka efter ett hackathon, och första versionen är live.",
        de: "Präsentationen, bei denen alle mitkommen. Das Publikum scannt einen Code, folgt den Folien auf dem eigenen Handy und lässt sich die schwierigen von KI erklären. Gegründet mit Tomáš Dračka nach einem Hackathon, die erste Version ist live.",
      } as T,
      more: { en: "Investing? Let's talk", sv: "Investerar du? Hör av dig", de: "Du investierst? Sprich mit mir" } as T,
    },
    water: {
      km: "2.5 km",
      title: { en: "Take a cup", sv: "Ta en mugg", de: "Greif zu" } as T,
      body: {
        en: "Halfway, so here's something free. A timer that shows if your reel script is too long, and my field guide to hackathons. No email needed.",
        sv: "Halvvägs, så här kommer något gratis. En timer som visar om ditt reel-manus är för långt, och min guide till hackathon. Ingen mejladress behövs.",
        de: "Halbzeit, also gibt es etwas gratis. Ein Timer, der zeigt, ob dein Reel-Skript zu lang ist, und mein Leitfaden für Hackathons. Ganz ohne E-Mail-Adresse.",
      } as T,
      more: { en: "Open the playbook", sv: "Öppna playbooken", de: "Playbook öffnen" } as T,
    },
    kilometer: {
      km: "3 km",
      title: "Kilometer Studios",
      body: {
        en: "Bags for people who run to work. I do business development and sales, and I host the runs. More than 100 founders and investors joined Sunrise & Run in Malmö for 5 km, a sauna and a cold plunge.",
        sv: "Väskor för folk som springer till jobbet. Jag jobbar med affärsutveckling och försäljning och håller i löprundorna. Över 100 grundare och investerare kom till Sunrise & Run i Malmö för 5 km, bastu och kallbad.",
        de: "Taschen für Leute, die zur Arbeit laufen. Ich mache Business Development und Vertrieb und veranstalte die Läufe. Über 100 Gründer und Investoren kamen zu Sunrise & Run in Malmö: 5 km, Sauna und Eisbad.",
      } as T,
      more: { en: "See the work", sv: "Se arbetet", de: "Zur Arbeit" } as T,
    },
    hackathons: {
      km: "4 km",
      title: { en: "Hackathons", sv: "Hackathon", de: "Hackathons" } as T,
      body: {
        en: "Six so far. A robot arm that sorts out faulty parts, a Pokémon parody that came second and won $1,000, and two projects that turned into real products.",
        sv: "Sex hittills. En robotarm som sorterar bort felaktiga delar, en Pokémon-parodi som kom tvåa och vann 1 000 dollar, och två projekt som blev riktiga produkter.",
        de: "Bisher sechs. Ein Roboterarm, der fehlerhafte Teile aussortiert, eine Pokémon-Parodie, die Zweite wurde und 1.000 Dollar gewann, und zwei Projekte, aus denen echte Produkte wurden.",
      } as T,
      more: { en: "Walk the map", sv: "Utforska kartan", de: "Karte erkunden" } as T,
    },
    finish: {
      km: "5 km",
      title: { en: "You made it", sv: "Du klarade det", de: "Geschafft" } as T,
      time: { en: "You ran my 5 km in {t}.", sv: "Du sprang mina 5 km på {t}.", de: "Du bist meine 5 km in {t} gelaufen." } as T,
      body: {
        en: "Now tell me what you're running towards. Clients, investors, builders and curious people are all welcome.",
        sv: "Berätta nu vart du är på väg. Kunder, investerare, byggare och nyfikna är alla välkomna.",
        de: "Jetzt erzähl mir, wohin du willst. Kunden, Investoren, Builder und Neugierige sind alle willkommen.",
      } as T,
      again: { en: "Run it again", sv: "Spring igen", de: "Noch mal laufen" } as T,
    },
  },
};

export const work = {
  title: { en: "Work", sv: "Arbete", de: "Arbeit" } as T,
  lead: {
    en: "An agency, a startup, a running brand and an AI product. This is where my weeks go.",
    sv: "En byrå, ett startup, ett löparmärke och en AI-produkt. Det är hit mina veckor går.",
    de: "Eine Agentur, ein Startup, eine Laufmarke und ein KI-Produkt. Damit verbringe ich meine Wochen.",
  } as T,
  role: { en: "Role", sv: "Roll", de: "Rolle" } as T,
  since: { en: "Since", sv: "Sedan", de: "Seit" } as T,
  projects: [
    {
      id: "viralense",
      name: "Viralense",
      role: { en: "Founder", sv: "Grundare", de: "Gründer" } as T,
      since: { en: "January 2026", sv: "Januari 2026", de: "Januar 2026" } as T,
      pitch: { en: "Turning content into customers", sv: "Innehåll som ger kunder", de: "Aus Content werden Kunden" } as T,
      body: {
        en: ["Views are nice, but a business needs leads and bookings. Viralense plans, films and edits short videos with that in mind, then automates what happens after someone watches.", "It grew out of running social media for a coach, and out of learning what makes my own posts travel."],
        sv: ["Visningar är trevligt, men ett företag behöver leads och bokningar. Viralense planerar, filmar och klipper korta videor med det målet, och automatiserar det som händer när någon har tittat klart.", "Det växte fram ur att jag skötte sociala medier åt en coach, och ur att jag lärde mig vad som får mina egna inlägg att spridas."],
        de: ["Views sind schön, aber ein Unternehmen braucht Leads und Buchungen. Viralense plant, dreht und schneidet Kurzvideos genau dafür und automatisiert, was nach dem Anschauen passiert.", "Entstanden ist es aus der Social-Media-Arbeit für einen Coach und daraus, dass ich gelernt habe, was meine eigenen Posts verbreitet."],
      },
      offers: { en: ["Short-form video", "AI automation", "Websites"], sv: ["Kortvideo", "AI-automation", "Webbplatser"], de: ["Kurzvideos", "KI-Automatisierung", "Websites"] },
      href: "https://viralense.com/",
      cta: { en: "Visit viralense.com", sv: "Besök viralense.com", de: "viralense.com besuchen" } as T,
    },
    {
      id: "paradeq",
      name: "Paradeq",
      role: { en: "Co-founder, with Tomáš Dračka", sv: "Medgrundare, med Tomáš Dračka", de: "Mitgründer, mit Tomáš Dračka" } as T,
      since: { en: "October 2026", sv: "Oktober 2026", de: "Oktober 2026" } as T,
      pitch: { en: "Slides that follow the audience", sv: "Bilder som följer publiken", de: "Folien, die dem Publikum folgen" } as T,
      body: {
        en: ["Everyone has lost the thread in a presentation. With Paradeq you scan a QR code and get the slides on your own phone, at your own pace, with AI explanations when something is hard. Afterwards the presenter sees real feedback.", "It began at Hack to Market and we have since tested it with students from five Danish universities. The first version is live, and we're open to investors."],
        sv: ["Alla har tappat tråden i en presentation. Med Paradeq skannar du en QR-kod och får bilderna i din egen mobil, i din egen takt, med AI-förklaringar när något är svårt. Efteråt får talaren riktig feedback.", "Det började på Hack to Market och vi har sedan testat det med studenter från fem danska universitet. Första versionen är live, och vi är öppna för investerare."],
        de: ["Jeder hat schon mal in einer Präsentation den Faden verloren. Mit Paradeq scannst du einen QR-Code und hast die Folien auf dem eigenen Handy, in deinem Tempo, mit KI-Erklärungen, wenn es schwierig wird. Danach bekommt der Vortragende echtes Feedback.", "Angefangen hat es bei Hack to Market, seitdem haben wir es mit Studierenden von fünf dänischen Unis getestet. Die erste Version ist live, und wir sind offen für Investoren."],
      },
      offers: { en: ["First version live", "Open to investors"], sv: ["Första versionen live", "Öppet för investerare"], de: ["Erste Version live", "Offen für Investoren"] },
      href: "/book",
      cta: { en: "Ask for a demo", sv: "Be om en demo", de: "Demo anfragen" } as T,
    },
    {
      id: "kilometer",
      name: "Kilometer Studios",
      role: { en: "Business development and sales", sv: "Affärsutveckling och försäljning", de: "Business Development und Vertrieb" } as T,
      since: { en: "June 2026", sv: "Juni 2026", de: "Juni 2026" } as T,
      pitch: { en: "Bags for running to work", sv: "Väskor för löppendling", de: "Taschen für den Lauf zur Arbeit" } as T,
      body: {
        en: ["A young brand from Lund that makes bags for run commuters. I open doors to shops and distributors, and I build the community around it.", "The best day so far was Sunrise & Run at The Drop in Malmö. More than 100 founders and investors got up early for 5 km, a sauna and a cold plunge."],
        sv: ["Ett ungt märke från Lund som gör väskor för löppendlare. Jag öppnar dörrar till butiker och distributörer och bygger communityn runt märket.", "Bästa dagen hittills var Sunrise & Run på The Drop i Malmö. Över 100 grundare och investerare gick upp tidigt för 5 km, bastu och kallbad."],
        de: ["Eine junge Marke aus Lund, die Taschen für Laufpendler macht. Ich öffne Türen zu Läden und Distributoren und baue die Community auf.", "Der beste Tag bisher war Sunrise & Run bei The Drop in Malmö. Über 100 Gründer und Investoren sind früh aufgestanden für 5 km, Sauna und Eisbad."],
      },
      offers: { en: ["Retail and distribution", "Community runs"], sv: ["Butiker och distribution", "Löprundor"], de: ["Handel und Distribution", "Community-Läufe"] },
      href: "", cta: { en: "", sv: "", de: "" } as T,
    },
    {
      id: "hintora",
      name: "Hintora",
      role: { en: "Sales and marketing", sv: "Försäljning och marknadsföring", de: "Sales und Marketing" } as T,
      since: { en: "December 2026", sv: "December 2026", de: "Dezember 2026" } as T,
      pitch: { en: "A companion that teaches you software", sv: "En kompanjon som lär dig program", de: "Ein Begleiter, der dir Software erklärt" } as T,
      body: {
        en: ["Hintora lives on your screen and walks you through any software, one step at a time.", "We built the first version at my very first hackathon. Now I help bring it to market."],
        sv: ["Hintora bor på din skärm och guidar dig genom vilket program som helst, ett steg i taget.", "Vi byggde första versionen på mitt allra första hackathon. Nu hjälper jag till att ta det till marknaden."],
        de: ["Hintora lebt auf deinem Bildschirm und führt dich Schritt für Schritt durch jede Software.", "Die erste Version haben wir auf meinem allerersten Hackathon gebaut. Jetzt helfe ich, sie auf den Markt zu bringen."],
      },
      offers: { en: ["AI companion", "Started at a hackathon"], sv: ["AI-kompanjon", "Började på ett hackathon"], de: ["KI-Begleiter", "Auf einem Hackathon gestartet"] },
      href: "", cta: { en: "", sv: "", de: "" } as T,
    },
  ],
};

export type Hack = { id: string; when: T; name: string; place: T; built: T; role?: T; result?: T };

export const hackathons = {
  title: { en: "Hackathons", sv: "Hackathon", de: "Hackathons" } as T,
  lead: {
    en: "Six hackathons, one prize, and two projects that didn't stop on Sunday.",
    sv: "Sex hackathon, ett pris och två projekt som inte tog slut på söndagen.",
    de: "Sechs Hackathons, ein Preis und zwei Projekte, die am Sonntag nicht aufgehört haben.",
  } as T,
  game: {
    title: { en: "Walk the map", sv: "Utforska kartan", de: "Erkunde die Karte" } as T,
    help: {
      en: "On Brokémon I drew the world map, so here's a small one of my own. Use the arrow keys, or tap a house to walk there.",
      sv: "I Brokémon ritade jag världskartan, så här är en liten egen. Använd piltangenterna eller tryck på ett hus för att gå dit.",
      de: "Bei Brokémon habe ich die Weltkarte gezeichnet, also hier eine kleine eigene. Nimm die Pfeiltasten oder tippe auf ein Haus, um hinzulaufen.",
    } as T,
    hello: { en: "Six houses, one for each hackathon. Go and knock.", sv: "Sex hus, ett för varje hackathon. Gå och knacka på.", de: "Sechs Häuser, eins für jeden Hackathon. Geh hin und klopf an." } as T,
    visited: { en: "{n} of 6 visited", sv: "{n} av 6 besökta", de: "{n} von 6 besucht" } as T,
    label: { en: "Pixel map with six houses. The full list follows below.", sv: "Pixelkarta med sex hus. Hela listan finns nedanför.", de: "Pixelkarte mit sechs Häusern. Die ganze Liste steht darunter." } as T,
  },
  listTitle: { en: "All six, newest first", sv: "Alla sex, senaste först", de: "Alle sechs, neueste zuerst" } as T,
  /** Newest first. */
  list: [
    {
      id: "junction", name: "Junction 2026", when: { en: "Nov 2026", sv: "Nov 2026", de: "Nov 2026" }, place: { en: "Espoo, Finland", sv: "Esbo, Finland", de: "Espoo, Finnland" },
      built: {
        en: "A robot arm that spots faulty parts on a production line and sorts them out. Built on the Intel track with three builders from Romania, at Europe's biggest hackathon: over 2,000 people picked from 4,500 applications.",
        sv: "En robotarm som hittar felaktiga delar på ett löpande band och sorterar bort dem. Byggd i Intel-spåret med tre byggare från Rumänien, på Europas största hackathon: över 2 000 personer utvalda bland 4 500 ansökningar.",
        de: "Ein Roboterarm, der fehlerhafte Teile am Fließband erkennt und aussortiert. Gebaut im Intel-Track mit drei Buildern aus Rumänien, auf Europas größtem Hackathon: über 2.000 Leute aus 4.500 Bewerbungen.",
      },
      role: { en: "Hackathon Hub ambassador for Sweden", sv: "Hackathon Hub-ambassadör för Sverige", de: "Hackathon-Hub-Botschafter für Schweden" },
    },
    {
      id: "idealab", name: "Explore IDEA Lab", when: { en: "Nov 2026", sv: "Nov 2026", de: "Nov 2026" }, place: { en: "Copenhagen School of Entrepreneurship", sv: "Copenhagen School of Entrepreneurship", de: "Copenhagen School of Entrepreneurship" },
      built: {
        en: "Two days of testing Paradeq with students from CBS, DTU, KU, AAU and ITU, then pitching it to the universities' incubators.",
        sv: "Två dagar där vi testade Paradeq med studenter från CBS, DTU, KU, AAU och ITU och sedan pitchade för universitetens inkubatorer.",
        de: "Zwei Tage, in denen wir Paradeq mit Studierenden von CBS, DTU, KU, AAU und ITU getestet und dann den Inkubatoren der Unis gepitcht haben.",
      },
    },
    {
      id: "h2m", name: "Hack to Market", when: { en: "Oct 2026", sv: "Okt 2026", de: "Okt 2026" }, place: { en: "By 21Moons, Sweden", sv: "Av 21Moons, Sverige", de: "Von 21Moons, Schweden" },
      built: {
        en: "I signed up at 9 the same morning. We built Paradeck: slides on every phone, AI summaries, and voice tracking that turns the slides for the presenter.",
        sv: "Jag anmälde mig klockan 9 samma morgon. Vi byggde Paradeck: bilderna i varje mobil, AI-sammanfattningar och röststyrning som byter bild åt talaren.",
        de: "Ich habe mich um 9 Uhr am selben Morgen angemeldet. Wir bauten Paradeck: Folien auf jedem Handy, KI-Zusammenfassungen und Spracherkennung, die für den Vortragenden umblättert.",
      },
      result: { en: "Became Paradeq", sv: "Blev Paradeq", de: "Wurde zu Paradeq" },
    },
    {
      id: "milo", name: "AI Game Console Hackathon", when: { en: "Sep 2026", sv: "Sep 2026", de: "Sep 2026" }, place: { en: "By Milo AI, Copenhagen", sv: "Av Milo AI, Köpenhamn", de: "Von Milo AI, Kopenhagen" },
      built: {
        en: "Brokémon, a retro Pokémon parody on the Arduino UNO Q, with meme sounds and characters worth talking to. My first hardware hackathon.",
        sv: "Brokémon, en retroparodi på Pokémon för Arduino UNO Q, med meme-ljud och figurer värda att prata med. Mitt första hårdvaruhackathon.",
        de: "Brokémon, eine Retro-Parodie auf Pokémon für den Arduino UNO Q, mit Meme-Sounds und Figuren, mit denen sich das Reden lohnt. Mein erster Hardware-Hackathon.",
      },
      role: { en: "World map, assets and UI", sv: "Världskarta, grafik och UI", de: "Weltkarte, Grafik und UI" },
      result: { en: "Runner-up, $1,000", sv: "Andra plats, 1 000 dollar", de: "Zweiter Platz, 1.000 Dollar" },
    },
    {
      id: "imessage", name: "iMessage Agent Hackathon", when: { en: "2026", sv: "2026", de: "2026" }, place: { en: "", sv: "", de: "" },
      built: {
        en: "AI agents that live inside iMessage. It's also where I met the team I later built Brokémon with.",
        sv: "AI-agenter som bor i iMessage. Det var också där jag träffade teamet som jag senare byggde Brokémon med.",
        de: "KI-Agenten, die in iMessage leben. Dort habe ich auch das Team getroffen, mit dem ich später Brokémon gebaut habe.",
      },
    },
    {
      id: "hintora", name: "Hintora", when: { en: "2026", sv: "2026", de: "2026" }, place: { en: "Online", sv: "Online", de: "Online" },
      built: {
        en: "My first hackathon. We built a visual AI companion that lives on your screen and teaches you any software.",
        sv: "Mitt första hackathon. Vi byggde en visuell AI-kompanjon som bor på din skärm och lär dig vilket program som helst.",
        de: "Mein erster Hackathon. Wir bauten einen visuellen KI-Begleiter, der auf deinem Bildschirm lebt und dir jede Software beibringt.",
      },
      result: { en: "Became a product", sv: "Blev en produkt", de: "Wurde ein Produkt" },
    },
  ] as Hack[],
};

export const playbook = {
  title: { en: "Playbook", sv: "Playbook", de: "Playbook" } as T,
  lead: {
    en: "The water station. Everything here is free, and you don't have to leave your email.",
    sv: "Vätskestationen. Allt här är gratis, och du behöver inte lämna din mejladress.",
    de: "Die Wasserstation. Hier ist alles gratis, und du musst keine E-Mail-Adresse dalassen.",
  } as T,
  timer: {
    title: { en: "Reel script timer", sv: "Manustimer för reels", de: "Skript-Timer für Reels" } as T,
    help: {
      en: "Paste what you plan to say. You'll see how long it runs, and which words land in the first three seconds, when people decide to stay or scroll.",
      sv: "Klistra in det du tänker säga. Du ser hur långt det blir och vilka ord som hamnar i de första tre sekunderna, när folk bestämmer sig för att stanna eller scrolla vidare.",
      de: "Füge ein, was du sagen willst. Du siehst, wie lang es dauert und welche Wörter in die ersten drei Sekunden fallen, in denen Leute bleiben oder weiterscrollen.",
    } as T,
    label: { en: "Your script", sv: "Ditt manus", de: "Dein Skript" } as T,
    sample: {
      en: "Your slides are losing half the room. Watch what happens when everyone gets them on their own phone. They scan one code. They go at their own pace. And when a slide is hard, they tap it and get an explanation. Try it at your next talk.",
      sv: "Dina bilder tappar halva publiken. Se vad som händer när alla får dem i sin egen mobil. De skannar en kod. De går i sin egen takt. Och när en bild är svår trycker de på den och får en förklaring. Testa på din nästa presentation.",
      de: "Deine Folien verlieren den halben Raum. Schau, was passiert, wenn alle sie auf dem eigenen Handy haben. Sie scannen einen Code. Sie gehen im eigenen Tempo. Und wenn eine Folie schwierig ist, tippen sie drauf und bekommen eine Erklärung. Probier es bei deinem nächsten Vortrag.",
    } as T,
    pace: { en: "Speaking pace", sv: "Taltempo", de: "Sprechtempo" } as T,
    paces: { en: ["Calm", "Normal", "Fast"], sv: ["Lugnt", "Normalt", "Snabbt"], de: ["Ruhig", "Normal", "Schnell"] },
    hook: { en: "The first 3 seconds", sv: "De första 3 sekunderna", de: "Die ersten 3 Sekunden" } as T,
    cuts: { en: "Line by line", sv: "Rad för rad", de: "Zeile für Zeile" } as T,
    words: { en: "{n} words", sv: "{n} ord", de: "{n} Wörter" } as T,
    seconds: { en: "seconds", sv: "sekunder", de: "Sekunden" } as T,
    verdicts: {
      empty: { en: "Write something to time it.", sv: "Skriv något så tar vi tid.", de: "Schreib etwas, dann läuft die Uhr." } as T,
      short: { en: "Short and quick. Good for one single idea.", sv: "Kort och snabbt. Bra för en enda idé.", de: "Kurz und schnell. Gut für eine einzige Idee." } as T,
      good: { en: "A comfortable length for one idea with a payoff.", sv: "Lagom längd för en idé med en poäng.", de: "Eine angenehme Länge für eine Idee mit Pointe." } as T,
      long: { en: "Getting long. Try cutting the line that explains the most.", sv: "Börjar bli långt. Testa att stryka raden som förklarar mest.", de: "Wird lang. Streich mal die Zeile, die am meisten erklärt." } as T,
      over: { en: "That's a lot for one reel. Could it be two?", sv: "Det är mycket för en reel. Kan det bli två?", de: "Das ist viel für ein Reel. Wären es zwei?" } as T,
    },
    copy: { en: "Copy with timecodes", sv: "Kopiera med tidskoder", de: "Mit Timecodes kopieren" } as T,
    copied: { en: "Copied", sv: "Kopierat", de: "Kopiert" } as T,
  },
  guide: {
    title: { en: "Hackathon field guide", sv: "Fältguide till hackathon", de: "Hackathon-Leitfaden" } as T,
    help: { en: "What six of them taught me.", sv: "Vad sex stycken har lärt mig.", de: "Was mir sechs davon beigebracht haben." } as T,
    tips: [
      {
        t: { en: "Sign up before you feel ready", sv: "Anmäl dig innan du känner dig redo", de: "Melde dich an, bevor du dich bereit fühlst" } as T,
        b: { en: "I registered for Hack to Market at 9 on the morning it started. That project is now Paradeq.", sv: "Jag anmälde mig till Hack to Market klockan 9 samma morgon som det började. Det projektet är nu Paradeq.", de: "Für Hack to Market habe ich mich am Startmorgen um 9 Uhr angemeldet. Aus dem Projekt wurde Paradeq." } as T,
      },
      {
        t: { en: "Find your next team at this one", sv: "Hitta nästa team på det här", de: "Finde hier dein nächstes Team" } as T,
        b: { en: "I met the Brokémon team at the iMessage Agent Hackathon. Talk to the tables around you, whatever happens to your own project.", sv: "Jag träffade Brokémon-teamet på iMessage Agent Hackathon. Prata med borden runt omkring, vad som än händer med ditt eget projekt.", de: "Das Brokémon-Team habe ich beim iMessage Agent Hackathon getroffen. Rede mit den Tischen um dich herum, egal wie es bei dir läuft." } as T,
      },
      {
        t: { en: "Take one job and finish it", sv: "Ta ett jobb och gör det klart", de: "Nimm eine Aufgabe und bring sie zu Ende" } as T,
        b: { en: "On Brokémon I made the world map, the assets and the UI. The rest of the team took the rest.", sv: "På Brokémon gjorde jag världskartan, grafiken och gränssnittet. Resten av teamet tog resten.", de: "Bei Brokémon habe ich Weltkarte, Grafik und UI gemacht. Den Rest hat der Rest des Teams übernommen." } as T,
      },
      {
        t: { en: "Try the thing you've never done", sv: "Testa det du aldrig gjort", de: "Probier, was du noch nie gemacht hast" } as T,
        b: { en: "Brokémon was my first hardware hackathon. We came second.", sv: "Brokémon var mitt första hårdvaruhackathon. Vi kom tvåa.", de: "Brokémon war mein erster Hardware-Hackathon. Wir wurden Zweite." } as T,
      },
      {
        t: { en: "Show it to strangers early", sv: "Visa det för främlingar tidigt", de: "Zeig es früh Fremden" } as T,
        b: { en: "At Explore IDEA Lab we put Paradeq in front of students from five universities in two days.", sv: "På Explore IDEA Lab visade vi Paradeq för studenter från fem universitet på två dagar.", de: "Beim Explore IDEA Lab haben wir Paradeq in zwei Tagen Studierenden von fünf Unis gezeigt." } as T,
      },
      {
        t: { en: "Open the laptop again on Monday", sv: "Öppna datorn igen på måndag", de: "Klapp den Laptop am Montag wieder auf" } as T,
        b: { en: "Two of my six projects are still alive, because someone kept working on them after the weekend.", sv: "Två av mina sex projekt lever fortfarande, för att någon fortsatte jobba på dem efter helgen.", de: "Zwei meiner sechs Projekte leben noch, weil jemand nach dem Wochenende weitergemacht hat." } as T,
      },
    ],
  },
};

export const about = {
  title: { en: "About me", sv: "Om mig", de: "Über mich" } as T,
  lead: {
    en: "I'm Quentin Feinäugle. I sign my posts Mr.Q.",
    sv: "Jag heter Quentin Feinäugle. Mina inlägg signerar jag Mr.Q.",
    de: "Ich bin Quentin Feinäugle. Meine Posts unterschreibe ich mit Mr.Q.",
  } as T,
  portrait: { en: "Portrait of Quentin, drawn in characters. Hover to see the photo.", sv: "Porträtt av Quentin, ritat med tecken. Håll muspekaren över för att se fotot.", de: "Porträt von Quentin aus Zeichen. Mit der Maus darüber siehst du das Foto." } as T,
  letter: {
    en: ["I like building things more than talking about them, so I keep signing up for hackathons I'm not ready for.", "Some of what comes out of them lasts. Paradeq started with a 9 a.m. sign-up. Hintora was my very first hackathon. Viralense goes back to editing videos for a coach.", "I study International Business at Lund University. The rest of the week I'm building, running with founders, or out with a camera at blue hour.", "If you're building something, or backing people who do, I'd love to hear about it."],
    sv: ["Jag gillar att bygga saker mer än att prata om dem, så jag fortsätter anmäla mig till hackathon jag inte är redo för.", "En del av det som kommer ut håller. Paradeq började med en anmälan klockan 9 på morgonen. Hintora var mitt allra första hackathon. Viralense går tillbaka till att klippa videor åt en coach.", "Jag läser International Business vid Lunds universitet. Resten av veckan bygger jag, springer med grundare eller är ute med kameran i den blå timmen.", "Bygger du något, eller backar du folk som gör det? Då vill jag gärna höra om det."],
    de: ["Ich baue lieber Dinge, als über sie zu reden, also melde ich mich weiter für Hackathons an, für die ich noch nicht bereit bin.", "Manches davon bleibt. Paradeq begann mit einer Anmeldung um 9 Uhr morgens. Hintora war mein allererster Hackathon. Viralense geht darauf zurück, dass ich Videos für einen Coach geschnitten habe.", "Ich studiere International Business an der Universität Lund. Den Rest der Woche baue ich, laufe mit Gründern oder bin zur blauen Stunde mit der Kamera unterwegs.", "Wenn du etwas baust oder Leute unterstützt, die das tun, erzähl mir davon."],
  } as Record<"en" | "sv" | "de", string[]>,
  numbersTitle: { en: "The audience I built", sv: "Publiken jag byggt", de: "Die Reichweite, die ich aufgebaut habe" } as T,
  numbers: [
    { n: { en: "2.1M", sv: "2,1 mn", de: "2,1 Mio." } as T, l: { en: "impressions on one LinkedIn post", sv: "visningar på ett LinkedIn-inlägg", de: "Impressionen mit einem LinkedIn-Post" } as T },
    { n: { en: "1M+", sv: "1 mn+", de: "1 Mio.+" } as T, l: { en: "views on my biggest reels", sv: "visningar på mina största reels", de: "Views auf meinen größten Reels" } as T },
    { n: { en: "5,000+", sv: "5 000+", de: "5.000+" } as T, l: { en: "followers on Instagram", sv: "följare på Instagram", de: "Follower auf Instagram" } as T },
    { n: { en: "100+", sv: "100+", de: "100+" } as T, l: { en: "people at one run I hosted", sv: "personer på en löprunda jag höll i", de: "Leute bei einem Lauf, den ich veranstaltet habe" } as T },
  ],
  rootsTitle: { en: "Before all this", sv: "Före allt det här", de: "Vor alldem" } as T,
  roots: [
    { y: "2019–21", n: "International Schools Film Festival", b: { en: "Founded and ran a film festival for international schools. My first time building something from nothing.", sv: "Grundade och drev en filmfestival för internationella skolor. Första gången jag byggde något från noll.", de: "Ein Filmfestival für internationale Schulen gegründet und geleitet. Das erste Mal, dass ich etwas aus dem Nichts gebaut habe." } as T },
    { y: "2021", n: "David Ahamer", b: { en: "Ran a coach's social media: strategy, filming his training sessions, editing. The start of what became Viralense.", sv: "Skötte en coachs sociala medier: strategi, filmning av träningspass, klippning. Början på det som blev Viralense.", de: "Social Media für einen Coach: Strategie, Trainings filmen, schneiden. Der Anfang von dem, was Viralense wurde." } as T },
    { y: "2021–22", n: "marketmind", b: { en: "Market research in Vienna. I watched how people really shop, tested apps and interviewed users.", sv: "Marknadsundersökningar i Wien. Jag såg hur folk faktiskt handlar, testade appar och intervjuade användare.", de: "Marktforschung in Wien. Ich habe beobachtet, wie Leute wirklich einkaufen, Apps getestet und Nutzer interviewt." } as T },
    { y: { en: "Now", sv: "Nu", de: "Jetzt" } as T, n: { en: "Lund University", sv: "Lunds universitet", de: "Universität Lund" } as T, b: { en: "BSc in International Business.", sv: "Kandidatprogram i International Business.", de: "BSc in International Business." } as T },
  ],
  photosTitle: { en: "I also take photos", sv: "Jag fotograferar också", de: "Ich fotografiere auch" } as T,
  photosBody: { en: "Available light, mostly around blue hour. These are from my photography site.", sv: "Befintligt ljus, oftast runt den blå timmen. De här kommer från min fotosajt.", de: "Vorhandenes Licht, meist um die blaue Stunde. Diese hier sind von meiner Foto-Website." } as T,
  photosCta: { en: "See them on shotbyquentin.com", sv: "Se dem på shotbyquentin.com", de: "Auf shotbyquentin.com ansehen" } as T,
  /** Put a file named after the id in public/photos (for example refuel.jpg) and it appears here. */
  photos: [
    { id: "ridge", t: "Two on the ridge", p: { en: "Atlantic coast, Morocco", sv: "Atlantkusten, Marocko", de: "Atlantikküste, Marokko" } as T },
    { id: "refuel", t: "Refuel", p: { en: "Skåne, Sweden", sv: "Skåne", de: "Schonen, Schweden" } as T },
    { id: "coastal", t: "Coastal light", p: { en: "Taghazout, Morocco", sv: "Taghazout, Marocko", de: "Taghazout, Marokko" } as T },
    { id: "ice", t: "Ice horizon", p: { en: "Öresund, Sweden", sv: "Öresund", de: "Öresund, Schweden" } as T },
    { id: "sun", t: "Sun and salt", p: { en: "Coney Island, New York", sv: "Coney Island, New York", de: "Coney Island, New York" } as T },
    { id: "medina", t: "Medina", p: { en: "Essaouira, Morocco", sv: "Essaouira, Marocko", de: "Essaouira, Marokko" } as T },
  ],
};

export const book = {
  title: { en: "Chat with me", sv: "Prata med mig", de: "Sprich mit mir" } as T,
  lead: {
    en: "One call, no pitch deck needed. Tell me what you're building, what you need, or what you'd like to back.",
    sv: "Ett samtal, ingen pitch deck behövs. Berätta vad du bygger, vad du behöver eller vad du vill investera i.",
    de: "Ein Gespräch, kein Pitch Deck nötig. Erzähl mir, was du baust, was du brauchst oder was du unterstützen willst.",
  } as T,
  pick: { en: "Pick a time", sv: "Välj en tid", de: "Such dir eine Zeit aus" } as T,
  write: { en: "What is it about?", sv: "Vad gäller det?", de: "Worum geht es?" } as T,
  topics: [
    { id: "client", l: { en: "I want videos that bring customers", sv: "Jag vill ha videor som ger kunder", de: "Ich will Videos, die Kunden bringen" } as T, s: { en: "Viralense: let's talk content", sv: "Viralense: vi pratar innehåll", de: "Viralense: Lass uns über Content reden" } as T },
    { id: "investor", l: { en: "I invest in startups", sv: "Jag investerar i startups", de: "Ich investiere in Startups" } as T, s: { en: "Paradeq: investor chat", sv: "Paradeq: investerarsamtal", de: "Paradeq: Investorengespräch" } as T },
    { id: "hello", l: { en: "Something else", sv: "Något annat", de: "Etwas anderes" } as T, s: { en: "Hi Quentin", sv: "Hej Quentin", de: "Hi Quentin" } as T },
  ],
  message: { en: "A line or two about you", sv: "Några rader om dig", de: "Ein, zwei Sätze über dich" } as T,
  placeholder: { en: "I'm building…", sv: "Jag bygger…", de: "Ich baue…" } as T,
  send: { en: "Open in email", sv: "Öppna i mejlen", de: "In der E-Mail öffnen" } as T,
  or: { en: "Or write to me directly at", sv: "Eller skriv direkt till", de: "Oder schreib mir direkt an" } as T,
};

export const meta = {
  home: { en: "Quentin builds", sv: "Quentin builds", de: "Quentin builds" } as T,
  description: {
    en: "Quentin Feinäugle runs the content agency Viralense, co-founded Paradeq and builds at hackathons. Run 5 km through his work, from blue hour to sunrise.",
    sv: "Quentin Feinäugle driver contentbyrån Viralense, är medgrundare till Paradeq och bygger på hackathon. Spring 5 km genom hans arbete, från blå timme till soluppgång.",
    de: "Quentin Feinäugle leitet die Content-Agentur Viralense, hat Paradeq mitgegründet und baut auf Hackathons. Ein 5-km-Lauf durch seine Arbeit, von der blauen Stunde bis zum Sonnenaufgang.",
  } as T,
};
