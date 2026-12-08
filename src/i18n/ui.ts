export const languages = {
  en: "English",
  it: "Italian",
};

export const defaultLang = "it";

export const ui = {
  en: {
    home: {
      title: "Home",
      description: "Alessandro Casungo's personal portfolio, web apps, and open-source projects.",
    },
    a11y: {
      skipToContent: "Skip to content",
      toggleTheme: "Toggle light and dark mode",
      selectLanguage: "Select language",
      toggleNowPlaying: "Toggle Spotify player",
      openInSpotify: "Open in Spotify",
      close: "Close",
    },
    navbar: {
      home: "Home",
      contact: "Contact Me",
    },
    intro: {
      title: "About Me",
      desc: "Hi, my name is Alessandro and I'm a guy passionate about design and programming. Below you'll find a section to contact me and another for projects I've contributed to or developed.",
    },
    contact: {
      title: "Contact Me",
    },
    apps: {
      featuredLabel: "Featured project",
      cards: {
        bereal: {
          title: "BeReal GDPR Explorer",
          desc: "A privacy-focused tool to explore and analyze your BeReal GDPR data export. View your posts, memories, and friends.",
          btnText: "Go to website",
        },
        cartaviva: {
          title: "CartaViva",
          desc: "Compose handwritten A4 pages, edit individual words, and export to SVG or PDF.",
          btnText: "Open CartaViva",
        },
        puntario: {
          title: "Puntario",
          desc: "An installable scoreboard for tennis, volleyball, Cucù, and Briscolone. It works offline and keeps match history on your device.",
          btnText: "Open Puntario",
        },
        excel2md: {
          title: "Excel to Markdown",
          desc: "Easily convert your Excel spreadsheets, Google Sheets, and CSV files into clean, formatted Markdown tables.",
          btnText: "Convert Table",
        },
        p7mreader: {
          title: "P7M Reader",
          desc: "Open and extract P7M files locally in your browser. No upload and no account: your document stays on your device.",
          btnText: "Open P7M Reader",
        },
        splitmedia: {
          title: "Split Your Media",
          desc: "Media splitting that actually works. Your files are processed locally and never leave your computer. Fast, secure, and 100% private.",
          btnText: "Split Files",
        },
        briefmaker: {
          title: "Briefmaker",
          desc: "Experience AI-powered design briefs and real-time virtual client interactions to enhance your expertise",
          btnText: "Go to the site!",
        },
      },
    },
    projects: {
      openSourceTitle: "Projects and tools",
      filterAll: "All",
      filterApps: "Apps",
      filterOpenSource: "Open source",
      openWebsite: "Open website",
      cards: {
        relationSync: {
          title: "Relation Sync for Obsidian",
          desc: "An Obsidian plugin that automates bidirectional YAML frontmatter relationships, with customizable relation pairs and bulk sync tools.",
          btnText: "View on GitHub",
        },
        sedbot: {
          title: "SedBot",
          desc: "A Telegram bot for POSIX sed-style text transformations in chats, designed to run on Cloudflare Workers.",
          btnText: "View on GitHub",
        },
        osservaprezziCarburantiHa: {
          title: "Osservaprezzi Carburanti for Home Assistant",
          desc: "A Home Assistant integration that retrieves Italian fuel prices from the MIMIT Osservaprezzi service and creates automatic sensors.",
          btnText: "View on GitHub",
        },
        msgEmlViewer: {
          title: "MSG/EML Viewer",
          desc: "A local browser viewer for email files in EML and MSG formats.",
          btnText: "Open web app",
        },
        markdownDocx: {
          title: "Markdown DOCX Formatter",
          desc: "A local browser tool that turns Markdown into consistently formatted Word documents.",
          btnText: "Open web app",
        },
      },
    },
    footer: {
      madeWith: "Made with",
      stack: "Astro, daisyUI & Cloudflare",
    },
    howMade: {
      title: "How this site is made",
      description: "A short technical overview of the tools, architecture, and deployment behind this website.",
      sections: {
        stack: {
          title: "Stack",
          body: "The site is built with Astro for routing and rendering, Svelte for interactive components, Tailwind CSS with daisyUI for styling, and Cloudflare Workers for deployment.",
        },
        content: {
          title: "Content and routing",
          body: "Astro handles file-based routes, localized pages, project content, and server-rendered endpoints. Reusable layouts and components keep the page structure consistent across the site.",
        },
        styling: {
          title: "Styling",
          body: "The interface uses Tailwind CSS utilities and daisyUI themes, with light and dark modes controlled client-side so the preferred theme loads before the page renders.",
        },
        deployment: {
          title: "Deployment",
          body: "The production build targets Cloudflare Workers through the Astro Cloudflare adapter, with Cloudflare Image Resizing used for optimized project images.",
        },
      },
    },
    galleries: {
      title: "Photo galleries",
      description: "Photos from events and parties.",
      backToGalleries: "Back to galleries",
      viewPhotos: "View photos",
      photosCount: "Photos",
      prevGallery: "Previous gallery",
      nextGallery: "Next gallery",
    },
    notFound: {
      title: "Page not found",
      heading: "Page not found",
      description: "The page you were looking for may have moved or been removed.",
      backHome: "Back to home",
    },
    nowPlaying: {
      title: "Alessandro is listening to",
      notPlayingSomethingText: "Normally you should see what I'm listening to on Spotify in real-time here, but now I'm not listening to anything :)",
      lastPlayedText: "Last played tracks",
      errorToast: "Couldn't load Spotify playback.",
      retry: "Try again",
      loading: "Loading Spotify playback…",
    },
  },
  it: {
    home: {
      title: "Pagina iniziale",
      description: "Portfolio personale di Alessandro Casungo: web app, strumenti e progetti open source.",
    },
    a11y: {
      skipToContent: "Salta al contenuto",
      toggleTheme: "Cambia tema",
      selectLanguage: "Seleziona la lingua",
      toggleNowPlaying: "Mostra o nascondi il player Spotify",
      openInSpotify: "Apri in Spotify",
      close: "Chiudi",
    },
    navbar: {
      home: "Home",
      contact: "Contattami",
    },
    intro: {
      title: "Su di me",
      desc: "Ciao, mi chiamo Alessandro e sono un ragazzo appassionato di design e programmazione. Sotto troverai una sezione per contattarmi e un'altra per i progetti a cui ho contribuito o che ho sviluppato.",
    },
    contact: {
      title: "Contattami",
    },
    apps: {
      featuredLabel: "Progetto in evidenza",
      cards: {
        bereal: {
          title: "BeReal GDPR Explorer",
          desc: "Uno strumento incentrato sulla privacy per esplorare e analizzare l'esportazione dei tuoi dati BeReal. Visualizza i tuoi post, ricordi e amici.",
          btnText: "Vai al sito web",
        },
        cartaviva: {
          title: "CartaViva",
          desc: "Componi pagine manoscritte in formato A4, modifica le singole parole ed esporta in SVG o PDF.",
          btnText: "Apri CartaViva",
        },
        puntario: {
          title: "Puntario",
          desc: "Un segnapunti installabile per tennis, pallavolo, Cucù e Briscolone. Funziona offline e salva lo storico sul dispositivo.",
          btnText: "Apri Puntario",
        },
        excel2md: {
          title: "Excel to Markdown",
          desc: "Converti facilmente i tuoi fogli di calcolo Excel, Google Sheets e file CSV in tabelle Markdown pulite e formattate.",
          btnText: "Converti Tabella",
        },
        p7mreader: {
          title: "P7M Reader",
          desc: "Apri ed estrai file P7M direttamente nel browser. Nessun upload e nessun account: il documento resta sul tuo dispositivo.",
          btnText: "Apri P7M Reader",
        },
        splitmedia: {
          title: "Split Your Media",
          desc: "Divisione dei media che funziona davvero. I tuoi file vengono elaborati localmente e non lasciano mai il tuo computer. Veloce, sicuro e privato al 100%.",
          btnText: "Dividi File",
        },
        briefmaker: {
          title: "Briefmaker",
          desc: "Sperimenta con brief di design generati dall'IA e interazioni in tempo reale con clienti virtuali per migliorare la tua esperienza lavorativa",
          btnText: "Vai al sito!",
        },
      },
    },
    projects: {
      openSourceTitle: "Progetti e strumenti",
      filterAll: "Tutti",
      filterApps: "App",
      filterOpenSource: "Open source",
      openWebsite: "Apri il sito web",
      cards: {
        relationSync: {
          title: "Relation Sync for Obsidian",
          desc: "Un plugin per Obsidian che automatizza le relazioni bidirezionali nel frontmatter YAML, con coppie personalizzabili e strumenti di sincronizzazione in massa.",
          btnText: "Apri su GitHub",
        },
        sedbot: {
          title: "SedBot",
          desc: "Un bot Telegram per trasformazioni testuali in stile POSIX sed nelle chat, progettato per funzionare su Cloudflare Workers.",
          btnText: "Apri su GitHub",
        },
        osservaprezziCarburantiHa: {
          title: "Osservaprezzi Carburanti for Home Assistant",
          desc: "Un'integrazione per Home Assistant che recupera i prezzi italiani dei carburanti dal servizio Osservaprezzi del MIMIT e crea sensori automatici.",
          btnText: "Apri su GitHub",
        },
        msgEmlViewer: {
          title: "MSG/EML Viewer",
          desc: "Un visualizzatore locale nel browser per file email nei formati EML e MSG.",
          btnText: "Apri web app",
        },
        markdownDocx: {
          title: "Markdown DOCX Formatter",
          desc: "Uno strumento locale nel browser che trasforma Markdown in documenti Word formattati in modo coerente.",
          btnText: "Apri web app",
        },
      },
    },
    footer: {
      madeWith: "Made with",
      stack: "Astro, daisyUI & Cloudflare",
    },
    howMade: {
      title: "Come è fatto questo sito",
      description: "Una breve panoramica tecnica degli strumenti, dell'architettura e del deploy dietro questo sito.",
      sections: {
        stack: {
          title: "Stack",
          body: "Il sito è costruito con Astro per routing e rendering, Svelte per i componenti interattivi, Tailwind CSS con daisyUI per lo stile e Cloudflare Workers per il deploy.",
        },
        content: {
          title: "Contenuti e routing",
          body: "Astro gestisce route basate sui file, pagine localizzate, contenuti dei progetti ed endpoint server-rendered. Layout e componenti riutilizzabili mantengono coerente la struttura delle pagine.",
        },
        styling: {
          title: "Stile",
          body: "L'interfaccia usa utility Tailwind CSS e temi daisyUI, con modalità chiara e scura controllate lato client così il tema preferito viene caricato prima del rendering della pagina.",
        },
        deployment: {
          title: "Deploy",
          body: "La build di produzione usa Cloudflare Workers tramite l'adapter Cloudflare di Astro, con Cloudflare Image Resizing per ottimizzare le immagini dei progetti.",
        },
      },
    },
    galleries: {
      title: "Gallerie fotografiche",
      description: "Foto di eventi e feste.",
      backToGalleries: "Torna alle gallerie",
      viewPhotos: "Guarda le foto",
      photosCount: "Foto",
      prevGallery: "Galleria precedente",
      nextGallery: "Galleria successiva",
    },
    notFound: {
      title: "Pagina non trovata",
      heading: "Pagina non trovata",
      description: "La pagina che cercavi potrebbe essere stata spostata o rimossa.",
      backHome: "Torna alla pagina iniziale",
    },
    nowPlaying: {
      title: "Alessandro sta ascoltando",
      notPlayingSomethingText: "Normalmente qua dovresti vedere cosa sto ascoltando su Spotify in tempo reale, ma ora non sto ascoltando niente :)",
      lastPlayedText: "Ultimi brani riprodotti",
      errorToast: "Impossibile caricare la riproduzione di Spotify.",
      retry: "Riprova",
      loading: "Caricamento della riproduzione di Spotify…",
    },
  },
} as const;
