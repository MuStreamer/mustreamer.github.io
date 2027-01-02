/* ==============================================================================
   MuStreamer - Multilingua i18n (IT / EN / FR / DE / ES / PT / NL / JA)
   Preserva automaticamente i testi originali italiani presenti nell'HTML.
   ============================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "mustreamer_lang";

  const LANG_META = {
    it: { flag: "🇮🇹", code: "IT", name: "Italiano", aria: "Cambia lingua", menuAria: "Seleziona lingua", pagesAria: "Pagine del sito", pagerAria: "Navigazione pagine", dock: { home: "Home", features: "Funzioni", tools: "Strumenti", community: "Forum", support: "Supporto" } },
    en: { flag: "🇬🇧", code: "EN", name: "English", aria: "Change language", menuAria: "Select language", pagesAria: "Site pages", pagerAria: "Page navigation", dock: { home: "Home", features: "Features", tools: "Tools", community: "Forum", support: "Support" } },
    fr: { flag: "🇫🇷", code: "FR", name: "Français", aria: "Changer de langue", menuAria: "Choisir la langue", pagesAria: "Pages du site", pagerAria: "Navigation des pages", dock: { home: "Accueil", features: "Fonctions", tools: "Outils", community: "Forum", support: "Support" } },
    de: { flag: "🇩🇪", code: "DE", name: "Deutsch", aria: "Sprache ändern", menuAria: "Sprache auswählen", pagesAria: "Seitenmenü", pagerAria: "Seitennavigation", dock: { home: "Start", features: "Features", tools: "Tools", community: "Forum", support: "Support" } },
    es: { flag: "🇪🇸", code: "ES", name: "Español", aria: "Cambiar idioma", menuAria: "Seleccionar idioma", pagesAria: "Páginas del sitio", pagerAria: "Navegación de páginas", dock: { home: "Inicio", features: "Funciones", tools: "Audio", community: "Foro", support: "Soporte" } },
    pt: { flag: "🇵🇹", code: "PT", name: "Português", aria: "Mudar idioma", menuAria: "Selecionar idioma", pagesAria: "Páginas do site", pagerAria: "Navegação de páginas", dock: { home: "Início", features: "Funções", tools: "Áudio", community: "Fórum", support: "Suporte" } },
    nl: { flag: "🇳🇱", code: "NL", name: "Nederlands", aria: "Taal wijzigen", menuAria: "Taal selecteren", pagesAria: "Sitepagina's", pagerAria: "Paginanavigatie", dock: { home: "Home", features: "Functies", tools: "Tools", community: "Forum", support: "Support" } },
    ja: { flag: "🇯🇵", code: "JA", name: "日本語", aria: "言語を変更", menuAria: "言語を選択", pagesAria: "サイトページ", pagerAria: "ページ移動", dock: { home: "ホーム", features: "機能", tools: "計測", community: "掲示板", support: "サポート" } }
  };

  const TRANSLATIONS = {
    "it": {
      "meta.muroom.title": "MuRoom — Come suona casa tua? | MuStreamer",
      "meta.muroom.desc": "MuRoom è lo spazio di MuStreamer dedicato all’acustica di casa. Ricrea la stanza, posiziona l’impianto e confronta diverse soluzioni in 3D.",
      "mr.new": "Novità",
      "mr.question": "Come suona casa tua<em>?</em>",
      "mr.lead": "Parti dalle misure della stanza. MuRoom ti suggerisce dove mettere i diffusori e dove sederti per ascoltare meglio.",
      "mr.discover": "Scopri MuRoom",
      "mr.intro": "Prima di spostare il divano, prova qui.",
      "mr.summary": "MuRoom è lo spazio di MuStreamer dedicato all’acustica di casa. Ricrea la stanza, posiziona l’impianto e confronta diverse soluzioni in 3D.",
      "mr.tour": "Come funziona",
      "mr.draw": "Disegna il tuo salotto.",
      "mr.drawText": "Inserisci larghezza, profondità e altezza. Aggiungi porte, finestre, tappeti e mobili. Sulla pianta sistema i diffusori e indica il posto da cui ascolti.",
      "mr.plan": "Pianta 2D",
      "mr.view": "Stanza 3D",
      "mr.compare": "Che cosa cambieresti?",
      "mr.compareText": "Se il divano è contro la parete, i bassi possono risultare troppo forti. Con «Migliora la stanza» puoi vedere dove spostarlo e perché. Prova il suggerimento nel modello, poi verifica con un brano che conosci bene.",
      "mr.demo": "Prova sulla pianta",
      "mr.move": "Spostati sul divano e osserva le distanze dai diffusori. Al centro sono uguali. Questa demo mostra la geometria di una stanza di esempio.",
      "mr.seat": "Punto d’ascolto",
      "mr.left": "Diffusore sinistro",
      "mr.right": "Diffusore destro",
      "mr.center": "Torna al centro",
      "mr.more": "Oltre la pianta",
      "mr.build": "Posso lasciare alcuni mobili al loro posto?",
      "mr.buildText": "Sì. Con «Costruisci la mia stanza» puoi partire da una stanza vuota o da quella attuale, tenere fermi i mobili e scegliere tra musica, TV o entrambe.",
      "mr.gear": "Come inserisco l’impianto?",
      "mr.gearText": "Nella sezione Impianto aggiungi sorgenti, amplificatore e diffusori. MuRoom confronta le caratteristiche di ampli e casse e ti aiuta a capire se lavorano bene insieme.",
      "mr.ai": "Che cosa posso chiedere a MuAI?",
      "mr.aiText": "Ad esempio, «Come riduco i bassi senza spostare il divano?». Se configuri MuAI, puoi discutere le proposte per la tua stanza e fissare un budget per eventuali acquisti.",
      "mr.listen": "Come posso fare una prova d’ascolto?",
      "mr.listenText": "Scegli «Metti a punto ad orecchio». Con i tuoi brani, MuRoom ti guida in quattro passaggi. Ascolta se la voce è al centro, se distingui le note basse, quanto è profonda la scena e se gli acuti ti affaticano. Le risposte aiutano a scegliere gli interventi da provare.",
      "mr.mic": "Serve un microfono?",
      "mr.micText": "Le stime si basano sul modello. Se vuoi confrontarle con una misura reale, scegli «Misura con microfono». Quando avvii il test, il Mac riproduce un segnale da 20 Hz a 20 kHz per cinque secondi. Puoi poi esaminare la risposta in frequenza e il tempo di riverbero.",
      "mr.start": "Apri MuRoom sul Mac.",
      "mr.startText": "In MuStreamer per Mac Direct, scegli MuRoom nella barra laterale. Se la voce è nascosta, puoi riattivarla nelle impostazioni.",
      "mr.download": "Scarica per Mac",
      "signal.badge": "PERCORSO DEL SEGNALE BIT-PERFECT",
      "signal.title": "Tre percorsi bit-perfect fino al tuo streamer",
      "signal.subtitle": "Scegli come viaggia l'audio tra la sorgente, il tuo dispositivo e lo streamer: i campioni arrivano al DAC fino a 24-bit / 192 kHz senza ricampionamento.",
      "signal.switchAria": "Modalità di invio allo streamer",
      "signal.diagramAria": "Schema animato del percorso del segnale dalla sorgente allo streamer",
      "signal.modeWav": "WAV Locale",
      "signal.modeFlac": "FLAC Puro",
      "signal.modeCloud": "Cloud Diretto",
      "signal.svgSource": "Qobuz, radio, file",
      "signal.svgSourceMeta": "fino a 24-bit / 192 kHz",
      "signal.svgDevice": "Il tuo dispositivo",
      "signal.svgStreamer": "Il tuo streamer",
      "signal.svgStreamerMeta": "DAC e diffusori",
      "signal.svgDevWav": "decodifica + DSP 64-bit",
      "signal.svgDevFlac": "ponte HTTP byte-per-byte",
      "signal.svgDevCloud": "invia solo l'indirizzo",
      "signal.svgWireWav": "WAV LPCM 24/192",
      "signal.svgWireFlac": "FLAC originale 1:1",
      "signal.svgWireCloudArc": "HTTPS dal servizio",
      "signal.svgWireCloudCtrl": "solo l'indirizzo",
      "signal.bestWav": "IDEALE PER STREAMER DATATI &amp; DSP 64-BIT",
      "signal.bestFlac": "BIT-PERFECT PREDEFINITO • RETE LEGGERA",
      "signal.bestCloud": "IDEALE PER STREAMER MODERNI &amp; BATTERIA",
      "signal.descWav": "<strong>WAV Locale:</strong> il dispositivo decodifica il FLAC in WAV LPCM bit-perfect (con DSP 64-bit, EQ e crossfeed facoltativi) e lo invia pronto allo streamer. Utile per streamer datati o lenti come il Naim Mu-so 1ª gen.",
      "signal.descFlac": "<strong>FLAC Puro:</strong> il file FLAC originale passa intatto byte-per-byte tramite un ponte HTTP trasparente (zero decodifica e zero buffer RAM) e decodifica direttamente il DAC dello streamer.",
      "signal.descCloud": "<strong>Cloud Diretto:</strong> il dispositivo manda solo l'indirizzo e lo streamer scarica direttamente da Qobuz via HTTPS (con fallback automatico al ponte FLAC sui modelli HTTP-only). Il telefono si può spegnere."
    },
    "en": {
      "meta.muroom.title": "MuRoom — How does your room sound? | MuStreamer",
      "meta.muroom.desc": "MuRoom brings room acoustics to MuStreamer. Recreate your space, place your system and compare layouts in 3D.",
      "mr.new": "New",
      "mr.question": "How does your room sound<em>?</em>",
      "mr.lead": "Start with your room dimensions. MuRoom suggests where to place your speakers and where to sit for better sound.",
      "mr.discover": "Explore MuRoom",
      "mr.intro": "Try it here before you move the sofa.",
      "mr.summary": "MuRoom brings room acoustics to MuStreamer. Recreate your space, place your system and compare layouts in 3D.",
      "mr.tour": "How it works",
      "mr.draw": "Draw your living room.",
      "mr.drawText": "Enter the width, depth and height. Add doors, windows, rugs and furniture. Place your speakers on the floor plan and mark where you listen.",
      "mr.plan": "2D floor plan",
      "mr.view": "3D room",
      "mr.compare": "What would you change?",
      "mr.compareText": "Bass can sound too strong when the sofa is against the wall. Choose “Improve the room” to see where to move it and why. Try the suggestion in the model, then listen to a track you know well.",
      "mr.demo": "Try the floor plan",
      "mr.move": "Move along the sofa and watch the distances to each speaker. They match in the middle. This demo shows the geometry of a sample room.",
      "mr.seat": "Listening position",
      "mr.left": "Left speaker",
      "mr.right": "Right speaker",
      "mr.center": "Back to centre",
      "mr.more": "Beyond the floor plan",
      "mr.build": "Can I keep some furniture in place?",
      "mr.buildText": "Yes. With the room builder, start from an empty room or your current layout, keep furniture in place and choose music, TV or both.",
      "mr.gear": "How do I add my system?",
      "mr.gearText": "Add your sources, amplifier and speakers in the system section. MuRoom compares the specifications of the amp and speakers to help you check how well they work together.",
      "mr.ai": "What can I ask MuAI?",
      "mr.aiText": "Try “How can I reduce the bass without moving my sofa?” Once you set up MuAI, you can discuss suggestions for your room and set a budget for new equipment.",
      "mr.listen": "How can I test the setup by ear?",
      "mr.listenText": "Use the guided listening test with your own music. Check whether the voice is centred, whether you can distinguish bass notes, how deep the soundstage feels and whether the treble is tiring. Your answers help MuRoom suggest adjustments.",
      "mr.mic": "Do I need a microphone?",
      "mr.micText": "Estimates use the room model. To compare them with a real measurement, choose the microphone option. When you start the test, your Mac plays a five-second sweep from 20 Hz to 20 kHz. You can then review frequency response and reverberation time.",
      "mr.start": "Open MuRoom on your Mac.",
      "mr.startText": "In MuStreamer for Mac Direct, choose MuRoom in the sidebar. If it’s hidden, you can turn it back on in Settings.",
      "mr.download": "Download for Mac",
      "signal.badge": "BIT-PERFECT SIGNAL PATH",
      "signal.title": "Three bit-perfect paths to your streamer",
      "signal.subtitle": "Choose how audio travels from the source through your device to your streamer: samples reach your DAC up to 24-bit / 192 kHz with zero resampling.",
      "signal.switchAria": "Streamer transport mode",
      "signal.diagramAria": "Animated signal path diagram from source to streamer",
      "signal.modeWav": "Local WAV",
      "signal.modeFlac": "Pure FLAC",
      "signal.modeCloud": "Cloud Direct",
      "signal.svgSource": "Qobuz, radio, files",
      "signal.svgSourceMeta": "up to 24-bit / 192 kHz",
      "signal.svgDevice": "Your device",
      "signal.svgStreamer": "Your streamer",
      "signal.svgStreamerMeta": "DAC & speakers",
      "signal.svgDevWav": "decode + 64-bit DSP",
      "signal.svgDevFlac": "byte-for-byte HTTP bridge",
      "signal.svgDevCloud": "sends URL only",
      "signal.svgWireWav": "Linear WAV 24/192",
      "signal.svgWireFlac": "Original FLAC 1:1",
      "signal.svgWireCloudArc": "HTTPS from service",
      "signal.svgWireCloudCtrl": "URL only",
      "signal.bestWav": "IDEAL FOR OLDER STREAMERS &amp; 64-BIT DSP",
      "signal.bestFlac": "DEFAULT BIT-PERFECT • LIGHTWEIGHT LAN",
      "signal.bestCloud": "IDEAL FOR MODERN STREAMERS &amp; BATTERY",
      "signal.descWav": "<strong>Local WAV:</strong> your device decodes FLAC to bit-perfect LPCM WAV (with optional 64-bit DSP, EQ and crossfeed) and sends it ready to play. Ideal for older or slower streamers such as the 1st-gen Naim Mu-so.",
      "signal.descFlac": "<strong>Pure FLAC:</strong> the original FLAC stream passes untouched byte-for-byte through a transparent local HTTP bridge (zero decoding, zero RAM buffering), while your streamer's DAC handles decoding.",
      "signal.descCloud": "<strong>Cloud Direct:</strong> your device sends only the stream address while your streamer downloads directly from Qobuz over HTTPS (with automatic FLAC bridge fallback on HTTP-only models). You can turn off your phone.",
      "community.emptyTitle": "Your reviews will be the first",
      "community.emptyText": "Only <strong>real reviews</strong> from people who use MuStreamer are published here, sent through the form above and approved by the developer. No review is ever invented or edited. Using MuStreamer? Tell us about your experience!",
      "community.emptyCta": "Write your review",
      "notice.short": "TIDAL suspended",
      "notice.hide": "Dismiss notice",
      "notice.tidal": "<strong>TIDAL support is temporarily suspended.</strong> We are working on an official TIDAL integration. Qobuz, Live Radio, Podcasts and Local Files work as usual.",
      "notice.close": "Close notice",
      "meta.index.title": "MuStreamer 1.2 - Bit-Perfect Audiophile Streaming for Mac, iPhone, Windows & Android",
      "meta.index.desc": "MuStreamer is now available for Mac, iPhone, iPad, Windows 10/11 and Android: 24-bit/192 kHz Bit-Perfect streaming, 3 modes (Pure FLAC, Cloud Direct, Local WAV), Qobuz, 50,000+ Live Radio FLAC, Podcasts and Hi-Fi tools.",
      "meta.privacy.title": "Privacy Policy — MuStreamer",
      "meta.privacy.desc": "MuStreamer Privacy Policy: total respect for your data, zero profiling, credentials safely stored locally on Mac and iPhone.",
      "meta.support.title": "Support & FAQ — MuStreamer",
      "meta.support.desc": "MuStreamer Support Center: frequently asked questions, UPnP connection guide, feedback and contact details.",
      "meta.community.title": "Reviews & Suggestions Forum — MuStreamer",
      "meta.community.desc": "Official MuStreamer Reviews & Suggestions Forum: leave a star review, suggest new Hi-Fi features, and read direct replies from the developer.",
      "nav.features": "Features",
      "nav.tools": "Hi-Fi Tools",
      "nav.story": "Our Story",
      "nav.specs": "Specs",
      "nav.support": "Support",
      "nav.community": "Reviews & Forum",
      "nav.privacy": "Privacy Policy",
      "nav.cta": "Download App",
      "nav.backToApp": "Back to App",
      "nav.menu": "Menu",
      "hero.otherPlatforms": "Other platforms",
      "hero.title": "New life for your Hi&#8209;Fi system.<br><span class=\"text-gradient\">Zero sonic compromises.</span>",
      "hero.lead": "Play <strong>Qobuz</strong> and your files at up to <strong>24-bit/192 kHz</strong> on your UPnP streamer. Enjoy live radio, podcasts and music from your NAS in the same player.",
      "hero.macPrevious": "Older version",
      "hero.macRecommended": "Recommended DMG",
      "hero.macCaption": "Mac Direct · 1.2.4 (15)",
      "hero.macStore": "Download (.dmg)",
      "hero.iosCaption": "Download on the",
      "hero.discoverBtn": "Explore Features",
      "hero.subtitle": "Available for <strong>macOS 14+</strong>, <strong>iOS &amp; iPadOS 17+</strong>, <strong>Windows 10/11 (64-bit)</strong>, <strong>Android 8.0+</strong> and <strong>Linux x86_64</strong> &bull; UPnP / DLNA Bit-Perfect.",
      "hero.macTip": "<strong>Mac</strong> · Open the <code>.dmg</code> and drag MuStreamer Direct to Applications. Check for updates in the app menu. &bull; <strong>Windows</strong> extract the <code>.zip</code> and run <code>mustreamer.exe</code> (SmartScreen: <em>More info &rarr; Run anyway</em>) &bull; <strong>Android</strong> open the <code>.apk</code> file and allow browser installation &bull; <strong>Linux</strong> make the <code>.AppImage</code> executable and run it, or extract the <code>.tar.gz</code> and run <code>./mustreamer</code>.",
      "hero.comingSoon": "Available now on <strong>Mac, iPhone, iPad, Windows &amp; Android</strong>!",
      "features.title": "Built by Audiophiles, for Audiophiles",
      "features.subtitle": "Every source and technology you need to overcome legacy protocol limits and enjoy every musical nuance.",
      "social.instagram": "Instagram @mustreamer",
      "social.reddit": "Reddit r/mustreamer",
      "social.kofi": "Buy me a coffee on Ko-fi",
      "story.kofiTitle": "Enjoying MuStreamer? Support the independent project",
      "story.kofiText": "MuStreamer is and will always stay 100% free, with zero ads and zero tracking. If it gave new life to your Hi-Fi system, you can optionally buy me a coffee on Ko-fi.",
      "story.kofiBtn": "Support on Ko-fi",
      "muai.badge": "COMING SOON • NEXT UPDATE",
      "muai.title": "MuDJ &amp; MuAI: Your Personal Hi-Fi DJ",
      "muai.desc": "Ask for a mood, genre, or tracks similar to what's playing: <strong>MuDJ</strong> builds 24-bit Hi-Res sets without repeats, learns from your skips, and introduces tracks with a natural studio voice. With <strong>MuAI</strong> you can chat about your catalog and discover audiophile recordings using your own local API key (BYOK) or the built-in free engine.",
      "muai.p1": "🎧 24-bit Sets on Qobuz",
      "muai.p2": "🎙️ Neural DJ Voice &amp; Radio Personas",
      "muai.p3": "🔒 100% Local API Keys (BYOK)",
      "muai.cardKicker": "MUDJ LIVE • 24-BIT / 96 KHZ SET",
      "muai.cardTitle": "Late-Night Jazz &amp; Warm Vocals",
      "muai.cardQuote": "“Opening with a warm analog master, then gently lifting the dynamics without repeating any recent tracks.”",
      "features.c7Title": "Worldwide Live Radio (50,000+)",
      "features.c7Desc": "Stations from 224 countries and audiophile lossless FLAC streams with live now-playing titles. Save Favorites, set quick P1–P6 Presets, add custom URLs, and export/import .M3U backups.",
      "features.c8Title": "Podcasts &amp; Daily Episodes",
      "features.c8Desc": "Italy and Global charts, instant search, and full-episode streaming on iPhone, Mac, AirPlay, and UPnP streamers with quick -15s / +30s skips and favorite shows.",
      "features.c9Title": "Local Hi-Res Files &amp; Studio Engine",
      "features.c9Desc": "Browse USB drives, external disks and folders on Mac, iPhone and iPad, and play FLAC, WAV, AIFF, ALAC and MP3 straight from them, without copying, even on your network streamer. The new studio panel lets you switch WAV Bit-Perfect, Native FLAC, max sample rate (44.1–192 kHz), and RAM Pre-buffering in one tap.",
      "features.c1Title": "100% Bit-Perfect & Hi-Res",
      "features.c1Desc": "Audio data reaches your stereo without unwanted resampling, bit truncation, or dynamic compression. Sample rates up to 192 kHz and 24-bit depth reproduced true to the master.",
      "features.c2Title": "Smart Local Decoding",
      "features.c2Desc": "If your streamer has an older CPU that struggles with heavy Hi-Res files (such as the 1st-gen Naim Mu-so), you can offload decoding to your Mac or iPhone, sending a lightweight, ultra-stable stream without dropouts.",
      "features.c3Title": "Integrated Qobuz",
      "features.c3Desc": "Complete listening freedom. Browse vast catalogs, Studio Master releases, and your favorite albums and tracks directly without ever leaving the app.",
      "features.c4Title": "Extended UPnP / DLNA Protocol",
      "features.c4Desc": "Instant discovery of network streamers, all-in-ones, and Wi-Fi DACs. Predictive anti-jitter buffering ensures rock-solid continuity even on busy wireless networks.",
      "features.c5Title": "Equalizer & Room Correction",
      "features.c5Desc": "10-band parametric equalizer with audiophile presets or fine-grained customization tailored to your room acoustics.",
      "features.c6Title": "Liquid Glass, Petrol Blue &amp; Playlists",
      "features.c6Desc": "Dark Liquid Glass interface customizable with Hi-Fi Orange and Classic Petrol Blue accents, ultra-high-resolution artwork, and full Qobuz &amp; local Playlist management.",
      "tools.badge": "Measurement Lab",
      "tools.title": "A Suite of Precision Tools",
      "tools.subtitle": "MuStreamer is more than a player: it integrates genuine acoustic analysis and calibration instruments praised by enthusiasts.",
      "tools.c1Title": "Analog VU Meter",
      "tools.c1Desc": "Response ballistics calibrated to international standards. Monitor real-time RMS levels and dynamic peaks for each stereo channel.",
      "tools.c2Title": "Spectrum Analyzer (RTA)",
      "tools.c2Desc": "Visualize acoustic energy from 20 Hz to over 20,000 Hz. Spot room resonances, bass boom, and high-frequency sparkle.",
      "tools.c3Title": "Listening-Spot SPL Meter",
      "tools.c3Desc": "Measure sound pressure levels in dB(A) and dB(C) directly via your Mac or iPhone microphone to protect your hearing and dial in the ideal volume.",
      "tools.c4Title": "Pink Noise & Tone Generator",
      "tools.c4Desc": "Output pink noise, white noise, or continuous frequency-sweep sine tones (20 Hz to 20 kHz) to calibrate speakers, subwoofers, and channel balance.",
      "story.badge": "Behind the Scenes",
      "story.title": "Why MuStreamer Was Born",
      "story.p1": "As the owner of an All-in-One system with quite a few years behind it (the legendary first-generation <strong>Naim Mu-so</strong>), I have always found its sound quality astonishing for its class. Over time, however, three major limitations stood out:",
      "story.li1": "<strong>No native Qobuz integration</strong>",
      "story.li2": "<strong>Unreliable Wi-Fi stability</strong> for anyone who cannot run an Ethernet cable and has to rely on first-generation Wi-Fi",
      "story.li3": "<strong>An aging internal processor</strong> no longer powerful enough to handle demanding Hi-Res streams smoothly without frustrating dropouts",
      "story.p2": "The only way to stream high-resolution lossless music was through the UPnP protocol. Unfortunately, existing apps on the store proved slow, unstable, visually dated, and stripped down to bare-bones features.",
      "story.p3": "That is why <strong>MuStreamer</strong> was created: a modern, fast application built by someone who genuinely listens to music, designed to meet real audiophile expectations. Inside you will find precision tools such as an <em>analog VU Meter</em>, a <em>real-time spectrum analyzer</em>, an <em>acoustic SPL meter</em> for your listening position, and an <em>audio signal generator</em> (variable test tones plus pink and white noise for calibration).",
      "story.p4": "Moreover, for anyone with streamers or speakers powered by older CPUs, MuStreamer introduces a crucial capability: choosing whether to offload decoding to your Mac or iPhone—completely relieving your stereo of heavy processing—or let the internal DAC decode it. Either way, the stream stays strictly <strong>Bit-Perfect</strong>, guaranteeing the purest sound possible.",
      "story.p5": "I hope MuStreamer gives your systems a second life and solves the very frustrations I experienced firsthand. The app is constantly evolving: for any suggestions, ideas, or bug reports, feel free to use the dedicated feedback section in Settings (all feedback is warmly welcomed! 😊).",
      "story.role": "Creator and Developer of MuStreamer",
      "specs.badge": "Tech Sheet",
      "specs.title": "Compatibility & Specifications",
      "specs.subtitle": "Every architectural detail of the MuStreamer ecosystem.",
      "specs.thParam": "Parameter",
      "specs.thSpec": "Supported Specification",
      "specs.r1Label": "Maximum Resolution",
      "specs.r1Val": "<strong>24-bit / 192 kHz</strong> (Hi-Res Studio Master Bit-Perfect)",
      "specs.r2Label": "Audio Formats",
      "specs.r3Label": "Services &amp; Sources",
      "specs.r3Val": "<strong>Qobuz</strong> (Hi-Res FLAC) &bull; <strong>50,000+ Live Radio</strong> (incl. FLAC) &bull; <strong>RSS Podcasts</strong> &bull; <strong>Local Files</strong>",
      "specs.r4Label": "Output Protocol",
      "specs.r4Val": "UPnP AV / DLNA MediaRenderer 1.0/2.0, AirPlay &amp; USB/Local DAC (WAV Bit-Perfect / Native FLAC)",
      "specs.r5Label": "Platforms",
      "specs.r5Soon": "🪟 <strong>Windows 10/11 (64-bit)</strong> &bull; 🤖 <strong>Android 8.0+</strong> — Available Now (v1.2)!",
      "specs.r6Label": "Languages &amp; Version",
      "specs.r6Val": "<strong>10 languages</strong> (IT, EN, FR, DE, ES, PT, NL, JA, ZH) &bull; <strong>iPhone / iPad v1.2.1</strong> &bull; <strong>Mac v1.2.4</strong> &bull; <strong>Windows, Android &amp; Linux v1.2.3</strong>",
      "footer.home": "Home",
      "footer.privacy": "Privacy Policy",
      "footer.support": "Support & Contact",
      "footer.copy": "&copy; 2026 MuStreamer. All rights reserved.",
      "footer.disclaimer": "<em>Legal & Trademarks Notice:</em> Naim, Mu-so and Qobuz are registered trademarks of their respective owners and are mentioned here solely for descriptive and hardware/software compatibility purposes. MuStreamer is an independent application crafted by enthusiasts for the Hi-Fi community.",
      "privacy.badge": "Official Document",
      "privacy.title": "Privacy Policy",
      "privacy.updated": "Last updated: December 24, 2026",
      "privacy.s1Title": "1. Our Privacy Philosophy",
      "privacy.s1Text": "MuStreamer was built for lovers of music and high-fidelity sound. We firmly believe your listening habits and personal data belong exclusively to you. For this reason, <strong>MuStreamer DOES NOT collect, store on remote servers, or sell any of your personal data or listening statistics to third parties</strong>.",
      "privacy.s2Title": "2. Streaming Service Credentials (Qobuz)",
      "privacy.s2Intro": "When you sign in to your Qobuz account inside the app:",
      "privacy.s2Li1": "Authentication tokens are exchanged <strong>directly and encrypted (HTTPS / TLS 1.3)</strong> between your device and the official Qobuz servers.",
      "privacy.s2Li2": "Credentials and session tokens are stored securely <strong>exclusively on your device</strong> using the system vault (Apple Keychain on macOS/iOS, Credential Manager on Windows, and Android Keystore with AES-GCM encryption).",
      "privacy.s2Li3": "No login credentials ever pass through proprietary or intermediary servers.",
      "privacy.s3Title": "3. Local Streaming & Home Network (UPnP / DLNA & Shared Session)",
      "privacy.s3Text": "MuStreamer discovers compatible speakers and streamers on your local Wi-Fi or Ethernet network using the standard SSDP / UPnP protocol. This process takes place <strong>entirely within your local network (LAN)</strong> and never sends data or IP addresses externally.",
      "privacy.s4Title": "4. Microphone & SPL Meter Permissions",
      "privacy.s4Text": "The Acoustic SPL Meter requires access to your built-in microphone to measure real-time sound pressure levels (dBA/dBC) at your listening spot. <strong>No audio samples are recorded, saved, or transmitted over the network</strong>: microphone audio is analyzed instantaneously in volatile memory and discarded immediately after measuring decibels.",
      "privacy.s4bTitle": "5. Live Radio, Podcasts, Local Files &amp; AI Keys (BYOK)",
      "privacy.s4bText": "Favorite Radio stations, P1–P6 Presets, custom URLs, and saved Podcasts stay stored exclusively on your device. When opening <strong>Local Audio Files</strong> (FLAC, WAV, AIFF, ALAC, MP3) on macOS, iOS, Windows, or Android, MuStreamer reads tracks locally and never uploads them. Any optional API keys for beta <strong>MuAI / MuDJ (BYOK)</strong> features are stored strictly on-device and sent directly over HTTPS only to your chosen AI provider (e.g., Google Gemini, OpenAI, Groq, OpenRouter, or local server), never through MuStreamer servers.",
      "privacy.new6Title": "6. Camera and CD or vinyl scanning (iPhone, iPad and Mac)",
      "privacy.new6Text": "The camera turns on only when you scan a disc, to read the barcode or the text on the cover. Recognition happens on your device: <strong>images are never saved or sent</strong>. To find the album, MuStreamer sends Qobuz only the barcode or the words it read. If Qobuz doesn't know the barcode, MuStreamer asks MusicBrainz, a public music database.",
      "privacy.new7Title": "7. Listening diary, MuWrapped and Music passport (iPhone, iPad and Mac)",
      "privacy.new7Text": "Ratings, notes and dates in the Diary stay <strong>only on your device</strong>, and you can delete them at any time. MuWrapped and Music passport statistics are off until you turn them on, and they also stay on your device. Ratings and notes reach MuAI only if you turn on the dedicated option: they then go to the AI service you chose, without dates or the streamer's name. When you look up an artist's country in the Passport, MuStreamer sends MusicBrainz only the artist's name.",
      "privacy.new8Title": "8. Photos, lyrics, podcasts and radio: who the app connects to",
      "privacy.new8Text": "To show artist photos, lyrics, podcasts and radio, the app looks up public information on external services: Deezer (artist photos), LRCLIB (lyrics), Apple's iTunes (podcasts and covers), Radio Browser (radio directory), Wikipedia and MusicBrainz (artist information). They receive only what the search needs, such as title and artist, and your IP address, as with any internet connection. <strong>MuStreamer never sends them your name, your account or your listening history.</strong>",
      "privacy.s5Title": "9. Zero Tracking & No Third-Party Cookies",
      "privacy.s5Text": "The application contains no advertising trackers, profiling libraries, Google Analytics, or third-party frameworks that collect behavioral metrics.",
      "privacy.s6Title": "10. Privacy Contact",
      "privacy.s6Text": "For any questions, clarifications, or requests regarding this policy, you can contact the development team directly at: <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a> or visit our <a href=\"support.html\" style=\"color: var(--accent-light); text-decoration: underline;\">support page</a>.",
      "support.badge": "Help & Community",
      "support.title": "Support & Frequently Asked Questions",
      "support.subtitle": "Need help with setup or want to share a suggestion? Find answers to common questions and our contact channels below.",
      "support.q1Title": "1. How do I connect my network streamer or Naim Mu-so to MuStreamer?",
      "support.q1Text": "Simply make sure your Mac, iPhone, iPad, Windows PC, or Android device is on the <strong>same Wi-Fi or Ethernet network</strong> as your streamer. MuStreamer scans automatically via multi-NIC SSDP/UPnP (including Naim Mu-so 1st/2nd gen, NDX 2, Linn, Cambridge, WiiM, and DLNA DACs) and shows in Diagnostics whether the streamer uses Ethernet or Wi-Fi.",
      "support.q2Title": "2. How do the 3 modes work: Pure FLAC, Cloud Direct, and Local WAV?",
      "support.q2Text": "From the studio <em>Diagnostics &amp; Audio Engine</em> panel (also reachable from the player on Apple, Windows, and Android), choose among <strong>3 audiophile modes</strong>:<br>&bull; <strong>Local WAV (LPCM Decoding + 64-Bit DSP)</strong>: Decodes FLAC/Hi-Res in RAM, applies 64-bit parametric EQ, Crossfeed and Phase, and streams uncompressed PCM/WAV with Instant HTTP Range Seek.<br>&bull; <strong>Pure FLAC (Streamer Pass-Through)</strong>: Byte-for-byte local HTTP bridge preserving original 24-bit/192 kHz FLAC straight to your streamer.<br>&bull; <strong>Cloud Direct (Zero-Proxy CDN)</strong>: Hands the certified CDN URL straight to compatible streamers with near-zero CPU load.",
      "support.q3Title": "3. Is Bit-Perfect mode always guaranteed?",
      "support.q3Text": "Yes. MuStreamer never applies unrequested software resampling. If a track is mastered at 24-bit / 96 kHz or 24-bit / 192 kHz, the digital audio data is preserved bit for bit all the way to your audio system.",
      "support.q4Title": "4. Which subscriptions are required for Qobuz?",
      "support.q4Text": "You can sign in with your regular Qobuz (Studio/Sublime) subscription. Meanwhile, <strong>50,000+ Live Radio</strong>, <strong>Podcasts</strong> and <strong>Local Audio Files</strong> playback all work <strong>free with no subscription required</strong>.",
      "support.q5NewTitle": "5. What is new in Apple v1.1 and Windows / Android v1.2?",
      "support.q5NewText": "With <strong>MuStreamer v1.1 (macOS / iOS / iPadOS)</strong> and <strong>v1.2 (Windows 10/11 &amp; Android)</strong> you get:<br>&bull; <strong>Full Windows 10/11 &amp; Android support</strong>: dark Liquid Glass interface, multi-NIC UPnP/DLNA discovery, 3 streaming modes, VU Meters, FFT, 64-bit DSP, and precision <code>&plusmn;5%</code> volume steps.<br>&bull; <strong>Live Radio &amp; Podcasts</strong>: 50,000+ stations from 224 countries (incl. FLAC lossless), 6 Quick Presets P1–P6, <code>.M3U</code> backup/import, and RSS Podcasts with <code>-15s / +30s</code> skips.<br>&bull; <strong>Local Files &amp; Instant Seek</strong>: instant playback of <code>FLAC, WAV, AIFF, ALAC, MP3</code> with HTTP Range Seeking and Ethernet/Wi-Fi telemetry.",
      "support.q5Title": "6. How can I send a suggestion or report an issue?",
      "support.q5Text": "Every piece of feedback from the audiophile community matters! You can send suggestions or bug reports anytime:<br>&bull; Through the <strong>Send Feedback</strong> section in the app's Settings panel.<br>&bull; By emailing us at: <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a>.",
      "support.bannerTitle": "Have more questions or want to talk to us?",
      "support.bannerText": "We promptly reply to every high-fidelity enthusiast.",
      "support.bannerBtn": "Contact Us via Email",
      "community.badge": "Audiophile Community • Forum & Reviews",
      "community.title": "Reviews, Suggestions & Forum",
      "community.subtitle": "This space is for everyday MuStreamer listeners: leave a review of your Hi-Fi setup, suggest new features or start a discussion. Every message goes straight to the developer; reviews are published here only after being verified.",
      "community.appStoreBtn": "★ Also Review on the App Store",
      "community.formTitle": "Write a Review or Suggestion",
      "community.formSubtitle": "Your message is sent in real time via email to Gianluca (MuStreamer's developer) to be published with an official reply.",
      "community.emailAlertTag": "🔔 Email Notification Active",
      "community.lblName": "Your Name or Nickname *",
      "community.lblEmail": "Your Email (to be notified when replied) *",
      "community.lblSetup": "Your Hi-Fi Setup / Streamer (optional)",
      "community.lblCategory": "Post Type",
      "community.catReview": "⭐ Listening Experience Review",
      "community.catSuggestion": "💡 New Feature Suggestion",
      "community.catQuestion": "🎧 Technical Question / UPnP Setup",
      "community.catBug": "🐛 Bug Report",
      "community.lblRating": "Overall Rating",
      "community.lblTitle": "Review or Thread Title *",
      "community.lblMessage": "Your Message *",
      "community.submitBtn": "Post & Notify Developer",
      "community.formPrivacyNote": "Your email is never shown publicly; it is only used to notify you when Gianluca replies.",
      "community.threadsTitle": "Community Discussions & Reviews",
      "community.threadsBadge": "Official Replies Active",
      "community.devBadge": "👨‍💻 Gianluca • Creator & Developer of MuStreamer",
      "nav.platforms": "Windows, Android &amp; Linux",
      "hero.winCaption": "Free for PC",
      "hero.winStore": "Windows (.zip)",
      "hero.andCaption": "Free APK Download",
      "hero.andStore": "Android (.apk)",
      "hero.linCaption": "Free download",
      "hero.linStore": "Linux (AppImage)",
      "plat.badge": "Major Release • Complete Ecosystem",
      "plat.title": "Now Available also on <span class=\"text-gradient\">Windows, Android &amp; Linux</span>",
      "plat.subtitle": "Bringing the full 24-bit/192 kHz Bit-Perfect engine, 3 audiophile modes, and studio measurement suite to Windows PCs, Linux PCs and Android phones &amp; tablets alongside Mac, iPhone, and iPad.",
      "plat.winTag": "WINDOWS DESKTOP • 64-BIT",
      "plat.winTitle": "MuStreamer for Windows Desktop",
      "plat.winDesc": "Control your Hi-Fi system directly from a Windows PC with the same dark Liquid Glass interface, multi-NIC SSDP discovery (Ethernet + Wi-Fi), and built-in lossless HTTP audio proxy.",
      "plat.winB1": "3 Modes: <strong>Pure FLAC</strong> (Pass-Through), <strong>Cloud Direct</strong>, and <strong>Local WAV + 64-bit DSP</strong>",
      "plat.winB2": "Automatic multi-adapter LAN/VPN discovery with Ethernet diagnostics &amp; live ping",
      "plat.winB3": "Vintage VU Meters, FFT Spectrum, Dynamic Range (DR), 10-band EQ &amp; desktop Mini-Player",
      "plat.winBtn": "Download Windows v1.2.3 (.zip)",
      "plat.winReq": "x64 Native • UPnP / DLNA",
      "plat.andTag": "HI-RES ANDROID APP",
      "plat.andTitle": "MuStreamer for Android Phones &amp; Tablets",
      "plat.andDesc": "Carry Qobuz Studio Master, 50,000+ FLAC Radio stations, Podcasts, and local files in your pocket with 24-bit/192 kHz Bit-Perfect streaming to Naim Mu-so and any UPnP renderer.",
      "plat.andB1": "Ultra-precise hardware volume steps in <strong>&plusmn;5%</strong> increments &amp; Instant HTTP Range Seek",
      "plat.andB2": "Continuous gapless queue, hi-res artwork, and 6 Quick Radio Presets P1–P6",
      "plat.andB3": "Real-time Wi-Fi jitter monitoring and Ethernet/Wi-Fi streamer link diagnostics",
      "plat.andBtn": "Download Android v1.2.3 (.apk)",
      "plat.andReq": "Phones &amp; Tablets",
      "plat.linTag": "LINUX DESKTOP • X86_64",
      "plat.linTitle": "MuStreamer for Linux PCs",
      "plat.linDesc": "The same desktop app on Ubuntu, Debian and Linux Mint: GStreamer audio engine, USB DAC detection, USB sticks and external drives for Local Files, dark GTK window.",
      "plat.linB1": "Portable AppImage or <strong>.tar.gz</strong> archive, no installation needed",
      "plat.linB2": "3 Modes: <strong>Pure FLAC</strong>, <strong>Cloud Direct</strong> and <strong>Local WAV + 64-bit DSP</strong> to UPnP/DLNA and OpenHome streamers",
      "plat.linB3": "Full-screen Hi-Fi Display (<strong>F11</strong>), 10 languages and automated testing on Ubuntu 24.04",
      "plat.linBtn": "Download Linux v1.2.3 (.AppImage)",
      "plat.linTar": "or .tar.gz",
      "plat.linReq": "Ubuntu 24.04+ / Debian 13+ • x86_64",
      "modal.contactBtn": "Request Link / Support",
      "modal.guideBtn": "Guide &amp; FAQ",
      "modal.winTitle": "MuStreamer v1.2 for Windows Desktop",
      "modal.winBody": "The Windows 10/11 (64-bit) v1.2 package downloads directly as a .zip archive: extract all files into a folder and launch mustreamer.exe (if Windows SmartScreen prompts, click More info -> Run anyway). Includes multi-NIC UPnP, 3 Bit-Perfect modes, and Hi-Fi studio tools.",
      "modal.winReqs": "<strong>Requirements:</strong> Windows 10 / 11 (x64) &bull; Local Wi-Fi or Ethernet connection to your UPnP/DLNA streamer",
      "modal.andTitle": "MuStreamer v1.2 for Android",
      "modal.andBody": "Android v1.2 is available as a direct signed .apk download from this website: 24-bit/192 kHz Bit-Perfect streaming to Naim Mu-so &amp; UPnP/DLNA renderers, ±5% volume steps, Instant HTTP Range Seek, 50,000+ FLAC Radios, and live Wi-Fi diagnostics.",
      "modal.andReqs": "<strong>Requirements:</strong> Android 8.0+ (ARM64) &bull; Phone or Tablet on your local Wi-Fi network"
    },
    "fr": {
      "meta.muroom.title": "MuRoom — Comment sonne votre salon ? | MuStreamer",
      "meta.muroom.desc": "MuRoom est l’espace de MuStreamer consacré à l’acoustique de votre pièce. Recréez votre salon, installez votre chaîne et comparez plusieurs agencements en 3D.",
      "mr.new": "Nouveauté",
      "mr.question": "Comment sonne votre salon <em>?</em>",
      "mr.lead": "Indiquez les dimensions de votre pièce. MuRoom vous conseille sur le placement des enceintes et le choix de votre position d’écoute.",
      "mr.discover": "Découvrir MuRoom",
      "mr.intro": "Avant de déplacer le canapé, essayez ici.",
      "mr.summary": "MuRoom est l’espace de MuStreamer consacré à l’acoustique de votre pièce. Recréez votre salon, installez votre chaîne et comparez plusieurs agencements en 3D.",
      "mr.tour": "Mode d’emploi",
      "mr.draw": "Dessinez votre salon.",
      "mr.drawText": "Saisissez la largeur, la profondeur et la hauteur. Ajoutez portes, fenêtres, tapis et meubles. Placez les enceintes sur le plan et indiquez votre position d’écoute.",
      "mr.plan": "Plan 2D",
      "mr.view": "Pièce 3D",
      "mr.compare": "Que changeriez-vous ?",
      "mr.compareText": "Un canapé contre le mur peut accentuer les graves. Demandez à MuRoom comment améliorer la pièce pour voir où le déplacer et pourquoi. Testez la proposition dans le modèle, puis écoutez un morceau que vous connaissez bien.",
      "mr.demo": "Essayez sur le plan",
      "mr.move": "Déplacez-vous sur le canapé et observez la distance à chaque enceinte. Au centre, les distances sont égales. Cette démo illustre la géométrie d’une pièce type.",
      "mr.seat": "Position d’écoute",
      "mr.left": "Enceinte gauche",
      "mr.right": "Enceinte droite",
      "mr.center": "Recentrer",
      "mr.more": "Au-delà du plan",
      "mr.build": "Puis-je garder certains meubles en place ?",
      "mr.buildText": "Oui. L’outil de création vous permet de partir d’une pièce vide ou de votre agencement actuel, de garder les meubles en place et de choisir la musique, la télévision ou les deux.",
      "mr.gear": "Comment ajouter ma chaîne hi-fi ?",
      "mr.gearText": "Ajoutez les sources, l’amplificateur et les enceintes dans la rubrique dédiée au système. MuRoom compare les caractéristiques de l’ampli et des enceintes pour vous aider à vérifier leur compatibilité.",
      "mr.ai": "Que demander à MuAI ?",
      "mr.aiText": "Par exemple, « Comment atténuer les graves sans déplacer le canapé ? » Après avoir configuré MuAI, discutez des propositions pour votre pièce et fixez un budget pour vos achats.",
      "mr.listen": "Comment tester le résultat à l’oreille ?",
      "mr.listenText": "Lancez l’écoute guidée avec vos morceaux. Vérifiez le centrage de la voix, la précision des notes graves, la profondeur de la scène et la fatigue liée aux aigus. Vos réponses aident MuRoom à proposer des ajustements.",
      "mr.mic": "Faut-il un microphone ?",
      "mr.micText": "Les estimations reposent sur le modèle. Pour les comparer à une mesure réelle, choisissez la mesure au microphone. Au lancement du test, le Mac émet un balayage de 20 Hz à 20 kHz pendant cinq secondes. Consultez ensuite la réponse en fréquence et le temps de réverbération.",
      "mr.start": "Ouvrez MuRoom sur Mac.",
      "mr.startText": "Dans MuStreamer pour Mac Direct, choisissez MuRoom dans la barre latérale. Si l’entrée est masquée, réactivez-la dans les réglages.",
      "mr.download": "Télécharger pour Mac",
      "signal.badge": "CHEMIN DU SIGNAL BIT-PERFECT",
      "signal.title": "Trois chemins bit-perfect jusqu'à votre streamer",
      "signal.subtitle": "Choisissez comment l'audio circule entre la source, votre appareil et le streamer : les échantillons atteignent votre DAC jusqu'en 24 bits / 192 kHz sans rééchantillonnage.",
      "signal.switchAria": "Mode de transport vers le streamer",
      "signal.diagramAria": "Schéma animé du chemin du signal de la source au streamer",
      "signal.modeWav": "WAV Local",
      "signal.modeFlac": "FLAC Pur",
      "signal.modeCloud": "Cloud Direct",
      "signal.svgSource": "Qobuz, radio, fichiers",
      "signal.svgSourceMeta": "jusqu'à 24 bits / 192 kHz",
      "signal.svgDevice": "Votre appareil",
      "signal.svgStreamer": "Votre streamer",
      "signal.svgStreamerMeta": "DAC et enceintes",
      "signal.svgDevWav": "décodage + DSP 64 bits",
      "signal.svgDevFlac": "pont HTTP bit à bit",
      "signal.svgDevCloud": "envoie l'adresse seule",
      "signal.svgWireWav": "WAV LPCM 24/192",
      "signal.svgWireFlac": "FLAC d'origine 1:1",
      "signal.svgWireCloudArc": "HTTPS du service",
      "signal.svgWireCloudCtrl": "l'adresse seule",
      "signal.bestWav": "IDÉAL POUR STREAMERS ANCIENS &amp; DSP 64 BITS",
      "signal.bestFlac": "BIT-PERFECT PAR DÉFAUT • RÉSEAU LÉGER",
      "signal.bestCloud": "IDÉAL POUR STREAMERS MODERNES &amp; BATTERIE",
      "signal.descWav": "<strong>WAV Local :</strong> votre appareil décode le FLAC en WAV LPCM bit-perfect (DSP 64 bits, EQ et crossfeed en option) et l'envoie prêt au streamer. Utile pour les streamers anciens ou lents comme le Naim Mu-so 1re gén.",
      "signal.descFlac": "<strong>FLAC Pur :</strong> le fichier FLAC d'origine passe intact octet par octet via un pont HTTP transparent (sans décodage ni tampon RAM), et le DAC du streamer décode lui-même.",
      "signal.descCloud": "<strong>Cloud Direct :</strong> votre appareil n'envoie que l'adresse, et le streamer télécharge directement depuis Qobuz en HTTPS (bascule auto sur le pont FLAC pour les modèles HTTP-only). Votre téléphone peut s'éteindre.",
      "community.emptyTitle": "Les premiers avis viendront de vous",
      "community.emptyText": "Seuls des <strong>avis réels</strong> de personnes qui utilisent MuStreamer sont publiés ici, envoyés via le formulaire ci-dessus et approuvés par le développeur. Aucun avis n'est inventé ni modifié. Vous utilisez MuStreamer ? Racontez-nous votre expérience !",
      "community.emptyCta": "Écrire votre avis",
      "notice.short": "TIDAL suspendu",
      "notice.hide": "Masquer l’avis",
      "notice.tidal": "<strong>Le support de TIDAL est temporairement suspendu.</strong> Nous travaillons à une intégration officielle avec TIDAL. Qobuz, les Radios Live, les Podcasts et les Fichiers Locaux fonctionnent normalement.",
      "notice.close": "Fermer l'avis",
      "meta.index.title": "MuStreamer 1.2 - Streaming Audiophile Bit-Perfect pour Mac, iPhone, Windows & Android",
      "meta.index.desc": "MuStreamer est désormais disponible sur Mac, iPhone, iPad, Windows 10/11 et Android : streaming Bit-Perfect 24-bit/192 kHz, 3 modes (FLAC Pur, Cloud Direct, WAV Local), Qobuz, 50 000+ Radios FLAC, Podcasts et outils Hi-Fi.",
      "meta.privacy.title": "Politique de Confidentialité — MuStreamer",
      "meta.privacy.desc": "Politique de confidentialité de MuStreamer : respect total des données, aucun pistage, identifiants stockés localement sur Mac et iPhone.",
      "meta.support.title": "Support & FAQ — MuStreamer",
      "meta.support.desc": "Centre d'aide MuStreamer : questions fréquentes, guide de connexion UPnP, commentaires et contacts.",
      "meta.community.title": "Avis & Forum Suggestions — MuStreamer",
      "meta.community.desc": "Forum officiel Avis et Suggestions de MuStreamer : laissez un avis étoilé, proposez des fonctions Hi-Fi et lisez les réponses directes du développeur.",
      "nav.features": "Fonctionnalités",
      "nav.tools": "Outils Hi-Fi",
      "nav.story": "Notre Histoire",
      "nav.specs": "Spécifications",
      "nav.support": "Support",
      "nav.community": "Avis & Forum",
      "nav.privacy": "Confidentialité",
      "nav.cta": "Télécharger l'App",
      "nav.backToApp": "Retour à l'App",
      "nav.menu": "Menu",
      "hero.otherPlatforms": "Autres plateformes",
      "hero.title": "Une nouvelle vie pour votre Hi&#8209;Fi.<br><span class=\"text-gradient\">Zéro compromis sonore.</span>",
      "hero.lead": "Écoutez <strong>Qobuz</strong> et vos fichiers jusqu’à <strong>24 bits/192 kHz</strong> sur votre lecteur UPnP. Retrouvez aussi la radio en direct, les podcasts et la musique de votre NAS.",
      "hero.macPrevious": "Ancienne version",
      "hero.macRecommended": "DMG recommandé",
      "hero.macCaption": "Mac Direct · 1.2.4 (15)",
      "hero.macStore": "Télécharger (.dmg)",
      "hero.iosCaption": "Télécharger dans",
      "hero.discoverBtn": "Découvrir les Fonctions",
      "hero.subtitle": "Disponible sur <strong>macOS 14+</strong>, <strong>iOS &amp; iPadOS 17+</strong>, <strong>Windows 10/11 (64-bit)</strong>, <strong>Android 8.0+</strong> et <strong>Linux x86_64</strong> &bull; UPnP / DLNA Bit-Perfect.",
      "hero.macTip": "<strong>Mac</strong> · Ouvrez le <code>.dmg</code> et glissez MuStreamer Direct dans Applications. Recherchez les mises à jour dans le menu de l’app. &bull; <strong>Windows</strong> extrayez le <code>.zip</code> et lancez <code>mustreamer.exe</code> (SmartScreen : <em>Informations complémentaires &rarr; Exécuter quand même</em>) &bull; <strong>Android</strong> ouvrez le fichier <code>.apk</code> et autorisez l'installation &bull; <strong>Linux</strong> rendez l'<code>.AppImage</code> exécutable et lancez-la, ou extrayez le <code>.tar.gz</code> et lancez <code>./mustreamer</code>.",
      "hero.comingSoon": "Disponible dès maintenant sur <strong>Mac, iPhone, iPad, Windows &amp; Android</strong> !",
      "features.title": "Conçu par et pour des Audiophiles",
      "features.subtitle": "Toutes les sources et technologies pour dépasser les limites des anciens protocoles et savourer chaque nuance musicale.",
      "features.c7Title": "Radios Live du Monde (50 000+)",
      "features.c7Desc": "Stations de 224 pays et flux audiophiles FLAC lossless avec titres en direct. Enregistrez vos Favoris, réglez 6 Préréglages P1–P6, ajoutez des URL personnalisées et exportez/importez vos sauvegardes .M3U.",
      "features.c8Title": "Podcasts &amp; Épisodes du Jour",
      "features.c8Desc": "Classements Italie et Monde, recherche instantanée et lecture intégrale des épisodes sur iPhone, Mac, AirPlay et streamers UPnP avec sauts rapides -15s / +30s et émissions favorites.",
      "features.c9Title": "Fichiers Locaux Hi-Res &amp; Moteur Studio",
      "features.c9Desc": "Parcourez clés USB, disques externes et dossiers sur Mac, iPhone et iPad, et lisez FLAC, WAV, AIFF, ALAC et MP3 directement, sans les copier, même sur votre streamer réseau. Le nouveau panneau studio règle en un geste WAV Bit-Perfect, FLAC Natif, fréquence max (44,1–192 kHz) et Pré-buffering RAM.",
      "features.c1Title": "100% Bit-Perfect & Hi-Res",
      "features.c1Desc": "Les données audio arrivent à votre chaîne sans rééchantillonnage, troncature de bits ni compression dynamique. Jusqu'à 192 kHz / 24 bits fidèles à l'original.",
      "features.c2Title": "Décodage Local Intelligent",
      "features.c2Desc": "Si votre lecteur possède un processeur plus lent face aux gros fichiers (comme le Naim Mu-so 1re gén.), confiez le décodage au Mac ou à l'iPhone et diffusez un flux fluide et ultra-stable sans coupures.",
      "features.c3Title": "Qobuz Intégrés",
      "features.c3Desc": "Liberté d'écoute totale. Accédez directement à d'immenses catalogues, nouveautés Studio Master et favoris sans quitter l'application.",
      "features.c4Title": "Protocole UPnP / DLNA Étendu",
      "features.c4Desc": "Détection instantanée des lecteurs réseau, tout-en-un et DAC Wi-Fi. Tampon prédictif anti-jitter pour garantir la continuité même en Wi-Fi.",
      "features.c5Title": "Égaliseur & Correction audio",
      "features.c5Desc": "Égaliseur paramétrique 10 bandes avec préréglages audiophiles ou réglage millimétré adapté à l'acoustique de votre pièce.",
      "features.c6Title": "Interface Hi-Fi Dark",
      "features.c6Desc": "Élégance pure en orange Hi-Fi et noir titane. Typographie soignée, pochettes haute résolution et commandes fluides et intuitives.",
      "tools.badge": "Laboratoire de Mesure",
      "tools.title": "Une Suite d'Outils de Précision",
      "tools.subtitle": "MuStreamer est plus qu'un lecteur : il intègre de véritables instruments d'analyse et de calibration acoustique.",
      "tools.c1Title": "VU-Mètre Analogique",
      "tools.c1Desc": "Balistique calibrée selon les standards internationaux. Surveillez en temps réel le niveau RMS et les crêtes dynamiques de chaque canal.",
      "tools.c2Title": "Analyseur de Spectre (RTA)",
      "tools.c2Desc": "Visualisez l'énergie sonore de 20 Hz à plus de 20 000 Hz. Identifiez les résonances de pièce, traînées de graves et brillance des aigus.",
      "tools.c3Title": "Sonomètre SPL au Point d'Écoute",
      "tools.c3Desc": "Mesurez la pression acoustique en dB(A) et dB(C) via le microphone du Mac ou de l'iPhone pour préserver votre audition et trouver le volume idéal.",
      "tools.c4Title": "Générateur Bruit Rose & Tonalités",
      "tools.c4Desc": "Émettez du bruit rose, bruit blanc ou des sinusoïdes à fréquence variable (20 Hz à 20 kHz) pour calibrer enceintes, caisson et balance.",
      "story.badge": "Dans les coulisses",
      "story.title": "Pourquoi MuStreamer est né",
      "story.p1": "Utilisateur d'un système Tout-en-Un ayant déjà quelques années (le mythique <strong>Naim Mu-so</strong> de première génération), j'ai toujours trouvé sa restitution sonore bluffante pour sa catégorie. Avec le temps, trois limites majeures sont toutefois apparues :",
      "story.li1": "<strong>L'absence d'intégration native avec Qobuz</strong>",
      "story.li2": "<strong>Une stabilité réseau capricieuse</strong> pour ceux qui, sans câble Ethernet, dépendent du Wi-Fi de première génération",
      "story.li3": "<strong>Un processeur interne devenu trop juste</strong> pour gérer de manière fluide les flux Hi-Res lourds sans coupures gênantes",
      "story.p2": "Le seul moyen de lire de la musique haute résolution était le protocole UPnP. Malheureusement, les applications disponibles se révélaient lentes, instables, datées graphiquement et très limitées.",
      "story.p3": "C'est ainsi qu'est née <strong>MuStreamer</strong> : une application moderne, rapide et pensée par un passionné pour répondre aux vraies exigences audiophiles. Elle intègre des outils de précision tels qu'un <em>VU-Mètre analogique</em>, un <em>analyseur de spectre en temps réel</em>, un <em>sonomètre acoustique</em> et un <em>générateur de signaux audio</em> (tonalités variables, bruit rose et blanc).",
      "story.p4": "De plus, pour les appareils dotés d'un CPU plus ancien, MuStreamer permet de déléguer le décodage au Mac ou à l'iPhone — soulageant entièrement la chaîne stéréo — ou de le laisser au DAC interne. Dans les deux cas, le flux reste rigoureusement <strong>Bit-Perfect</strong>.",
      "story.p5": "J'espère que MuStreamer redonnera une nouvelle jeunesse à vos systèmes. L'app évolue sans cesse : pour toute idée ou remarque, utilisez la section dédiée dans les Réglages (chaque retour est bienvenu ! 😊).",
      "story.role": "Créateur et Développeur de MuStreamer",
      "specs.badge": "Fiche Technique",
      "specs.title": "Compatibilité & Spécifications",
      "specs.subtitle": "Tous les détails techniques de l'écosystème MuStreamer.",
      "specs.thParam": "Paramètre",
      "specs.thSpec": "Spécification Supportée",
      "specs.r1Label": "Résolution Maximale",
      "specs.r1Val": "<strong>24-bit / 192 kHz</strong> (Hi-Res Studio Master Bit-Perfect)",
      "specs.r2Label": "Formats Audio",
      "specs.r3Label": "Services &amp; Sources",
      "specs.r3Val": "<strong>Qobuz</strong> (Hi-Res FLAC) &bull; <strong>50 000+ Radios Live</strong> (dont FLAC) &bull; <strong>Podcasts RSS</strong> &bull; <strong>Fichiers Locaux</strong>",
      "specs.r4Label": "Protocole de Sortie",
      "specs.r4Val": "UPnP AV / DLNA MediaRenderer 1.0/2.0, AirPlay et DAC USB/Local (WAV Bit-Perfect / FLAC Natif)",
      "specs.r5Label": "Plateformes",
      "specs.r5Soon": "🪟 <strong>Windows 10/11 (64-bit)</strong> &bull; 🤖 <strong>Android 8.0+</strong> — Disponibles dès maintenant (v1.2) !",
      "specs.r6Label": "Langues &amp; Version",
      "specs.r6Val": "<strong>10 langues</strong> (IT, EN, FR, DE, ES, PT, NL, JA, ZH) &bull; <strong>iPhone / iPad v1.2.1</strong> &bull; <strong>Mac v1.2.4</strong> &bull; <strong>Windows, Android &amp; Linux v1.2.3</strong>",
      "footer.home": "Accueil",
      "footer.privacy": "Confidentialité",
      "footer.support": "Support & Contacts",
      "footer.copy": "&copy; 2026 MuStreamer. Tous droits réservés.",
      "footer.disclaimer": "<em>Mentions Légales & Marques :</em> Naim, Mu-so et Qobuz sont des marques déposées de leurs propriétaires respectifs, citées uniquement à titre descriptif et de compatibilité. MuStreamer est une application indépendante créée par des passionnés pour la communauté Hi-Fi.",
      "privacy.badge": "Document Officiel",
      "privacy.title": "Politique de Confidentialité",
      "privacy.updated": "Dernière mise à jour : 24 décembre 2026",
      "privacy.s1Title": "1. Notre philosophie sur la vie privée",
      "privacy.s1Text": "MuStreamer est conçue pour les amoureux de musique et de haute fidélité. Vos habitudes d'écoute et données personnelles vous appartiennent exclusivement. Ainsi, <strong>MuStreamer NE collecte, NE stocke sur aucun serveur distant et NE vend aucune donnée personnelle ou statistique d'écoute à des tiers</strong>.",
      "privacy.s2Title": "2. Identifiants des Services de Streaming (Qobuz)",
      "privacy.s2Intro": "Lorsque vous vous connectez à votre compte Qobuz :",
      "privacy.s2Li1": "Les jetons d'authentification sont échangés <strong>directement et de façon chiffrée (HTTPS / TLS 1.3)</strong> avec les serveurs officiels de Qobuz.",
      "privacy.s2Li2": "Vos identifiants restent <strong>exclusivement sur votre appareil</strong> via le coffre-fort système (Trousseau Apple sur macOS/iOS, Credential Manager sur Windows et Android Keystore chiffré AES-GCM).",
      "privacy.s2Li3": "Aucune donnée de connexion ne transite par des serveurs intermédiaires.",
      "privacy.s3Title": "3. Streaming Local et Réseau Domestique (UPnP / DLNA)",
      "privacy.s3Text": "MuStreamer détecte vos enceintes sur votre réseau Wi-Fi ou Ethernet local via SSDP / UPnP. Ce processus s'effectue <strong>uniquement sur votre réseau local (LAN)</strong> sans aucun envoi vers l'extérieur.",
      "privacy.s4Title": "4. Microphone et Sonomètre (SPL Meter)",
      "privacy.s4Text": "Le Sonomètre utilise le microphone intégré pour calculer en temps réel la pression acoustique (dBA/dBC). <strong>Aucun son n'est enregistré, sauvegardé ou transmis</strong> : l'analyse s'effectue en mémoire vive et est effacée immédiatement.",
      "privacy.s4bTitle": "5. Radios Live, Podcasts et Fichiers Audio Locaux",
      "privacy.s4bText": "Vos radios favorites, préréglages P1–P6, URL personnalisées et podcasts enregistrés restent stockés exclusivement sur votre appareil. Les flux audio sont lus directement depuis la station ou le flux RSS choisi, sans serveur intermédiaire. Lorsque vous ouvrez des <strong>Fichiers Audio Locaux</strong> (FLAC, WAV, AIFF, ALAC, MP3), MuStreamer les lit uniquement via les autorisations sécurisées Sandbox Apple / app Fichiers : aucun fichier local n'est jamais envoyé à l'extérieur.",
      "privacy.new6Title": "6. Appareil photo et numérisation de CD et vinyles (iPhone, iPad et Mac)",
      "privacy.new6Text": "L'appareil photo s'active uniquement lorsque vous scannez un disque, pour lire le code-barres ou le texte de la pochette. La reconnaissance se fait sur votre appareil : <strong>les images ne sont ni enregistrées ni envoyées</strong>. Pour trouver l'album, MuStreamer envoie à Qobuz uniquement le code-barres ou les mots lus. Si Qobuz ne connaît pas le code, MuStreamer interroge MusicBrainz, une base de données musicale publique.",
      "privacy.new7Title": "7. Journal d'écoute, MuWrapped et Passeport musical (iPhone, iPad et Mac)",
      "privacy.new7Text": "Les notes, commentaires et dates du Journal restent <strong>uniquement sur votre appareil</strong> et vous pouvez les effacer à tout moment. Les statistiques de MuWrapped et du Passeport musical, désactivées tant que vous ne les activez pas, restent elles aussi sur l'appareil. Vos notes et commentaires ne parviennent à MuAI que si vous activez l'option dédiée : ils sont alors envoyés au service d'IA que vous avez choisi, sans les dates ni le nom du streamer. Lorsque vous cherchez le pays d'un artiste dans le Passeport, MuStreamer envoie à MusicBrainz uniquement son nom.",
      "privacy.new8Title": "8. Photos, paroles, podcasts et radio : à qui l'app se connecte",
      "privacy.new8Text": "Pour afficher les photos d'artistes, les paroles, les podcasts et les radios, l'app cherche des informations publiques sur des services externes : Deezer (photos d'artistes), LRCLIB (paroles), iTunes d'Apple (podcasts et pochettes), Radio Browser (annuaire des radios), Wikipédia et MusicBrainz (informations sur les artistes). Ils reçoivent uniquement ce qui est nécessaire à la recherche, comme le titre et l'artiste, ainsi que votre adresse IP, comme pour toute connexion à Internet. <strong>MuStreamer ne leur envoie ni votre nom, ni votre compte, ni votre historique d'écoute.</strong>",
      "privacy.s5Title": "9. Aucun Pistage ni Cookie Tiers",
      "privacy.s5Text": "L'application ne contient aucun traceur publicitaire, outil de profilage ni bibliothèque tierce d'analyse comportementale.",
      "privacy.s6Title": "10. Contact Confidentialité",
      "privacy.s6Text": "Pour toute question concernant cette politique, écrivez-nous à : <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a> ou consultez notre <a href=\"support.html\" style=\"color: var(--accent-light); text-decoration: underline;\">page d'assistance</a>.",
      "support.badge": "Assistance & Communauté",
      "support.title": "Support & Foire Aux Questions",
      "support.subtitle": "Besoin d'aide pour configurer l'application ou une suggestion à partager ? Retrouvez ici les réponses aux questions courantes.",
      "support.q1Title": "1. Comment connecter mon lecteur réseau ou Naim Mu-so à MuStreamer ?",
      "support.q1Text": "Assurez-vous que votre Mac, iPhone, iPad, PC Windows ou appareil Android est sur le <strong>même réseau Wi-Fi ou Ethernet</strong> que le streamer. MuStreamer analyse automatiquement le réseau via SSDP/UPnP multi-cartes et indique dans le diagnostic si le streamer est relié en Ethernet ou Wi-Fi.",
      "support.q2Title": "2. Comment fonctionnent les 3 modes : FLAC Pur, Cloud Direct et WAV Local ?",
      "support.q2Text": "Dans le panneau <em>Diagnostic &amp; Moteur Audio</em> (sur Apple, Windows et Android), choisissez parmi <strong>3 modes audiophiles</strong> :<br>&bull; <strong>WAV Local (PCM + DSP 64-Bit)</strong> : Décode en RAM, applique l'EQ 64-bit, Crossfeed et Phase, et diffuse du WAV non compressé avec Seek Instantané HTTP Range.<br>&bull; <strong>FLAC Pur (Pass-Through)</strong> : Pont HTTP local bit-à-bit préservant le flux FLAC 24-bit/192 kHz jusqu'au streamer.<br>&bull; <strong>Cloud Direct (Zéro-Proxy)</strong> : Envoie l'URL CDN directement aux streamers compatibles.",
      "support.q3Title": "3. Le mode Bit-Perfect est-il toujours garanti ?",
      "support.q3Text": "Oui. MuStreamer n'applique aucun rééchantillonnage logiciel non sollicité. Les morceaux 24-bit / 96 kHz ou 192 kHz restent intacts bit pour bit.",
      "support.q4Title": "4. Quels abonnements faut-il pour Qobuz ?",
      "support.q4Text": "Vous pouvez vous connecter avec votre abonnement Qobuz (Studio/Sublime). Les <strong>50 000+ Radios Live</strong>, les <strong>Podcasts</strong> et la lecture de <strong>Fichiers Audio Locaux</strong> fonctionnent quant à eux <strong>gratuitement et sans abonnement</strong>.",
      "support.q5NewTitle": "5. Quelles sont les nouveautés Apple v1.1 et Windows / Android v1.2 ?",
      "support.q5NewText": "Avec <strong>MuStreamer v1.1 (macOS / iOS / iPadOS)</strong> et <strong>v1.2 (Windows 10/11 &amp; Android)</strong> :<br>&bull; <strong>Support complet Windows 10/11 &amp; Android</strong> : interface Liquid Glass sombre, UPnP/DLNA multi-interfaces, 3 modes audio, Vumètres, FFT, DSP 64-bit et paliers de volume <code>&plusmn;5%</code>.<br>&bull; <strong>Radios Live &amp; Podcasts</strong> : 50 000+ stations (dont FLAC lossless), 6 présélections P1–P6, import/export <code>.M3U</code> et Podcasts RSS.<br>&bull; <strong>Fichiers Locaux &amp; Seek Instantané</strong> : lecture directe <code>FLAC, WAV, AIFF, ALAC, MP3</code> avec Seek HTTP Range et télémétrie Ethernet/Wi-Fi.",
      "support.q5Title": "6. Comment envoyer une suggestion ou signaler un problème ?",
      "support.q5Text": "Vos retours sont précieux !<br>&bull; Via la section <strong>Envoyer un avis</strong> dans les Réglages de l'application.<br>&bull; Par email à : <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a>.",
      "support.bannerTitle": "D'autres questions ou envie d'échanger ?",
      "support.bannerText": "Nous répondons rapidement à chaque passionné de haute fidélité.",
      "support.bannerBtn": "Nous contacter par Email",
      "community.badge": "Communauté Audiophile • Forum & Avis",
      "community.title": "Avis, Suggestions & Forum",
      "community.subtitle": "Cet espace est dédié aux utilisateurs quotidiens de MuStreamer : laissez un avis sur votre système Hi-Fi, proposez de nouvelles fonctions ou lancez une discussion. Chaque message parvient directement au développeur ; les avis ne sont publiés ici qu'après vérification.",
      "community.appStoreBtn": "★ Noter aussi sur l'App Store",
      "community.formTitle": "Écrire un Avis ou une Suggestion",
      "community.formSubtitle": "Votre message est envoyé en temps réel par e-mail à Gianluca (développeur de MuStreamer) pour publication avec réponse officielle.",
      "community.emailAlertTag": "🔔 Alerte E-mail Active",
      "community.lblName": "Votre Nom ou Pseudo *",
      "community.lblEmail": "Votre E-mail (pour être prévenu de la réponse) *",
      "community.lblSetup": "Votre Système Hi-Fi / Streamer (optionnel)",
      "community.lblCategory": "Type de Contribution",
      "community.catReview": "⭐ Avis d'Écoute",
      "community.catSuggestion": "💡 Suggestion de Fonctionnalité",
      "community.catQuestion": "🎧 Question Technique / Setup UPnP",
      "community.catBug": "🐛 Signalement d'Anomalie",
      "community.lblRating": "Note Globale",
      "community.lblTitle": "Titre de l'Avis ou du Sujet *",
      "community.lblMessage": "Votre Message *",
      "community.submitBtn": "Publier & Prévenir le Développeur",
      "community.formPrivacyNote": "Votre e-mail n'est jamais affiché publiquement ; il sert uniquement à vous prévenir lorsque Gianluca répond.",
      "community.threadsTitle": "Discussions & Avis de la Communauté",
      "community.threadsBadge": "Réponses Officielles Actives",
      "community.devBadge": "👨‍💻 Gianluca • Créateur & Développeur de MuStreamer",
      "nav.platforms": "Windows, Android &amp; Linux",
      "hero.winCaption": "Gratuit pour PC",
      "hero.winStore": "Windows (.zip)",
      "hero.andCaption": "Téléchargement APK gratuit",
      "hero.andStore": "Android (.apk)",
      "hero.linCaption": "Téléchargement gratuit",
      "hero.linStore": "Linux (AppImage)",
      "plat.badge": "Grande Nouveauté • Écosystème Complet",
      "plat.title": "Désormais disponible sur <span class=\"text-gradient\">Windows, Android &amp; Linux</span>",
      "plat.subtitle": "Le moteur Bit-Perfect 24-bit/192 kHz, les 3 modes audiophiles et la suite studio débarquent sur PC Windows, PC Linux et smartphones/tablettes Android, en plus de Mac, iPhone et iPad.",
      "plat.winTag": "WINDOWS DESKTOP • 64-BIT",
      "plat.winTitle": "MuStreamer pour Windows Desktop",
      "plat.winDesc": "Pilotez votre chaîne Hi-Fi depuis un PC Windows avec la même interface Liquid Glass sombre, découverte SSDP multi-cartes (Ethernet + Wi-Fi) et proxy audio lossless local.",
      "plat.winB1": "3 Modes : <strong>FLAC Pur</strong> (Pass-Through), <strong>Cloud Direct</strong> et <strong>WAV Local + DSP 64-bit</strong>",
      "plat.winB2": "Scan automatique multi-interfaces LAN/VPN avec diagnostic Ethernet et ping en direct",
      "plat.winB3": "Vumètres vintage, Spectre FFT, Dynamic Range (DR), EQ 10 bandes et Mini-Lecteur bureau",
      "plat.winBtn": "Télécharger Windows v1.2.3 (.zip)",
      "plat.winReq": "x64 Natif • UPnP / DLNA",
      "plat.andTag": "APP ANDROID HI-RES",
      "plat.andTitle": "MuStreamer pour Smartphones &amp; Tablettes Android",
      "plat.andDesc": "Emportez Qobuz Studio Master, 50 000+ Radios FLAC, Podcasts et vos fichiers locaux avec un streaming Bit-Perfect 24-bit/192 kHz vers Naim Mu-so et tout streamer UPnP.",
      "plat.andB1": "Contrôle précis du volume par paliers <strong>&plusmn;5%</strong> et Seek Instantané HTTP Range",
      "plat.andB2": "File d'attente gapless continue, pochettes haute résolution et 6 Présélections P1–P6",
      "plat.andB3": "Suivi en temps réel du jitter Wi-Fi et état du lien Ethernet/Wi-Fi du streamer",
      "plat.andBtn": "Télécharger APK Android v1.2.3 (.apk)",
      "plat.andReq": "Smartphones &amp; Tablettes",
      "plat.linTag": "BUREAU LINUX • X86_64",
      "plat.linTitle": "MuStreamer pour PC Linux",
      "plat.linDesc": "La même application de bureau sur Ubuntu, Debian et Linux Mint : moteur audio GStreamer, DAC USB reconnus, clés et disques externes pour les Fichiers locaux, fenêtre GTK sombre.",
      "plat.linB1": "AppImage portable ou archive <strong>.tar.gz</strong>, sans installation",
      "plat.linB2": "3 Modes : <strong>FLAC Pur</strong>, <strong>Cloud Direct</strong> et <strong>WAV Local + DSP 64 bits</strong> vers les streamers UPnP/DLNA et OpenHome",
      "plat.linB3": "Hi-Fi Display plein écran (<strong>F11</strong>), 10 langues et tests automatiques sur Ubuntu 24.04",
      "plat.linBtn": "Télécharger Linux v1.2.3 (.AppImage)",
      "plat.linTar": "ou .tar.gz",
      "plat.linReq": "Ubuntu 24.04+ / Debian 13+ • x86_64",
      "modal.contactBtn": "Demander le Lien / Support",
      "modal.guideBtn": "Guide &amp; FAQ",
      "modal.winTitle": "MuStreamer v1.2 pour Windows Desktop",
      "modal.winBody": "La version Windows 10/11 (64-bit) v1.2 se télécharge en archive .zip : extrayez tout le dossier puis lancez mustreamer.exe (SmartScreen : Informations complémentaires -> Exécuter quand même). Inclut UPnP multi-cartes, 3 modes Bit-Perfect et outils studio.",
      "modal.winReqs": "<strong>Prérequis :</strong> Windows 10 / 11 (x64) &bull; Réseau local Wi-Fi ou Ethernet vers votre streamer UPnP/DLNA",
      "modal.andTitle": "MuStreamer v1.2 pour Android",
      "modal.andBody": "L'app Android v1.2 est disponible en téléchargement direct .apk signé sur ce site : streaming Bit-Perfect 24-bit/192 kHz vers Naim Mu-so &amp; UPnP/DLNA, volume ±5%, Seek Instantané, 50 000+ Radios FLAC et diagnostic Wi-Fi.",
      "modal.andReqs": "<strong>Prérequis :</strong> Android 8.0+ (ARM64) &bull; Smartphone ou tablette sur réseau Wi-Fi local"
    },
    "de": {
      "meta.muroom.title": "MuRoom — Wie klingt dein Raum? | MuStreamer",
      "meta.muroom.desc": "MuRoom ist der Bereich für Raumakustik in MuStreamer. Bilde dein Zimmer nach, stelle deine Anlage auf und vergleiche verschiedene Anordnungen in 3D.",
      "mr.new": "Neu",
      "mr.question": "Wie klingt dein Raum<em>?</em>",
      "mr.lead": "Gib die Raummaße ein. MuRoom empfiehlt dir, wo du die Lautsprecher aufstellen und wo du sitzen kannst, um besser zu hören.",
      "mr.discover": "MuRoom entdecken",
      "mr.intro": "Teste es hier, bevor du das Sofa verrückst.",
      "mr.summary": "MuRoom ist der Bereich für Raumakustik in MuStreamer. Bilde dein Zimmer nach, stelle deine Anlage auf und vergleiche verschiedene Anordnungen in 3D.",
      "mr.tour": "So funktioniert’s",
      "mr.draw": "Zeichne dein Wohnzimmer.",
      "mr.drawText": "Gib Breite, Tiefe und Höhe ein. Ergänze Türen, Fenster, Teppiche und Möbel. Platziere die Lautsprecher auf dem Grundriss und markiere deinen Hörplatz.",
      "mr.plan": "2D-Grundriss",
      "mr.view": "3D-Raum",
      "mr.compare": "Was würdest du ändern?",
      "mr.compareText": "Steht das Sofa direkt an der Wand, kann der Bass zu stark sein. Lass dir zeigen, wohin du es verschieben kannst und warum. Probiere den Vorschlag im Modell aus und höre dir dann ein vertrautes Stück an.",
      "mr.demo": "Im Grundriss ausprobieren",
      "mr.move": "Verschiebe den Hörplatz auf dem Sofa und beobachte die Abstände zu den Lautsprechern. In der Mitte sind sie gleich. Die Demo zeigt die Geometrie eines Beispielraums.",
      "mr.seat": "Hörplatz",
      "mr.left": "Linker Lautsprecher",
      "mr.right": "Rechter Lautsprecher",
      "mr.center": "Zurück zur Mitte",
      "mr.more": "Mehr als ein Grundriss",
      "mr.build": "Können manche Möbel stehen bleiben?",
      "mr.buildText": "Ja. Starte die Raumplanung mit einem leeren Raum oder deiner aktuellen Einrichtung. Du kannst Möbel an ihrem Platz lassen und Musik, Fernsehen oder beides auswählen.",
      "mr.gear": "Wie füge ich meine Anlage hinzu?",
      "mr.gearText": "Füge im Anlagenbereich Quellen, Verstärker und Lautsprecher hinzu. MuRoom vergleicht die technischen Daten von Verstärker und Lautsprechern und hilft dir zu beurteilen, wie gut sie zusammenpassen.",
      "mr.ai": "Was kann ich MuAI fragen?",
      "mr.aiText": "Zum Beispiel „Wie reduziere ich den Bass, ohne das Sofa zu verschieben?“ Nach der Einrichtung von MuAI kannst du Vorschläge für deinen Raum besprechen und ein Budget für Anschaffungen festlegen.",
      "mr.listen": "Wie kann ich die Aufstellung nach Gehör prüfen?",
      "mr.listenText": "Starte den geführten Hörtest mit deiner Musik. Achte auf die Stimme in der Mitte, die Trennung der Basstöne, die Tiefe der Bühne und darauf, ob die Höhen ermüden. Deine Antworten helfen MuRoom, Änderungen vorzuschlagen.",
      "mr.mic": "Brauche ich ein Mikrofon?",
      "mr.micText": "Die Schätzungen beruhen auf dem Modell. Für einen Vergleich mit einer echten Messung wählst du die Mikrofonmessung. Beim Test spielt dein Mac fünf Sekunden lang einen gleitenden Ton von 20 Hz bis 20 kHz ab. Danach kannst du Frequenzgang und Nachhallzeit prüfen.",
      "mr.start": "Öffne MuRoom auf dem Mac.",
      "mr.startText": "Wähle in MuStreamer für Mac Direct den Eintrag MuRoom in der Seitenleiste. Wenn er ausgeblendet ist, aktiviere ihn in den Einstellungen.",
      "mr.download": "Für Mac laden",
      "signal.badge": "BIT-PERFECT SIGNALWEG",
      "signal.title": "Drei Bit-Perfect-Wege bis zu Ihrem Streamer",
      "signal.subtitle": "Wählen Sie, wie das Signal von der Quelle über Ihr Gerät zum Streamer gelangt: bis zu 24 Bit / 192 kHz ohne Resampling bis zum DAC.",
      "signal.switchAria": "Übertragungsmodus zum Streamer",
      "signal.diagramAria": "Animiertes Signalweg-Schema von der Quelle zum Streamer",
      "signal.modeWav": "Lokales WAV",
      "signal.modeFlac": "Reines FLAC",
      "signal.modeCloud": "Cloud Direkt",
      "signal.svgSource": "Qobuz, Radio, Dateien",
      "signal.svgSourceMeta": "bis 24 Bit / 192 kHz",
      "signal.svgDevice": "Ihr Gerät",
      "signal.svgStreamer": "Ihr Streamer",
      "signal.svgStreamerMeta": "DAC & Lautsprecher",
      "signal.svgDevWav": "Decodierung + 64-Bit-DSP",
      "signal.svgDevFlac": "Byte-für-Byte HTTP-Brücke",
      "signal.svgDevCloud": "sendet nur die Adresse",
      "signal.svgWireWav": "WAV LPCM 24/192",
      "signal.svgWireFlac": "Original-FLAC 1:1",
      "signal.svgWireCloudArc": "HTTPS vom Dienst",
      "signal.svgWireCloudCtrl": "nur die Adresse",
      "signal.bestWav": "IDEAL FÜR ÄLTERE STREAMER &amp; 64-BIT-DSP",
      "signal.bestFlac": "STANDARD BIT-PERFECT • LEICHTES NETZ",
      "signal.bestCloud": "IDEAL FÜR MODERNE STREAMER &amp; AKKU",
      "signal.descWav": "<strong>Lokales WAV:</strong> Ihr Gerät decodiert FLAC bitgenau in LPCM-WAV (optional mit 64-Bit-DSP, EQ und Crossfeed) und sendet es spielfertig an den Streamer. Ideal für ältere oder langsamere Streamer wie den Naim Mu-so 1. Gen.",
      "signal.descFlac": "<strong>Reines FLAC:</strong> Die originale FLAC-Datei fließt Byte für Byte unverändert über eine transparente HTTP-Brücke (ohne Decodierung und ohne RAM-Puffer), während der DAC des Streamers decodiert.",
      "signal.descCloud": "<strong>Cloud Direkt:</strong> Ihr Gerät sendet nur die Adresse und der Streamer lädt direkt per HTTPS von Qobuz (mit automatischem FLAC-Brücken-Fallback bei reinen HTTP-Modellen). Das Smartphone kann ausgeschaltet werden.",
      "community.emptyTitle": "Die ersten Bewertungen kommen von euch",
      "community.emptyText": "Hier werden <strong>nur echte Bewertungen</strong> von Menschen veröffentlicht, die MuStreamer nutzen – gesendet über das Formular oben und vom Entwickler freigegeben. Keine Bewertung wird erfunden oder verändert. Du nutzt MuStreamer? Erzähl uns von deiner Erfahrung!",
      "community.emptyCta": "Bewertung schreiben",
      "notice.short": "TIDAL pausiert",
      "notice.hide": "Hinweis ausblenden",
      "notice.tidal": "<strong>Die TIDAL-Unterstützung ist vorübergehend ausgesetzt.</strong> Wir arbeiten an einer offiziellen TIDAL-Integration. Qobuz, Live-Radio, Podcasts und lokale Dateien funktionieren wie gewohnt.",
      "notice.close": "Hinweis schließen",
      "meta.index.title": "MuStreamer 1.2 - Bit-Perfect Audiophile Streaming für Mac, iPhone, Windows & Android",
      "meta.index.desc": "MuStreamer ist jetzt für Mac, iPhone, iPad, Windows 10/11 und Android verfügbar: 24-Bit/192 kHz Bit-Perfect, 3 Modi (Reines FLAC, Cloud Direkt, Lokales WAV), Qobuz, 50.000+ FLAC-Radios, Podcasts & Hi-Fi-Tools.",
      "meta.privacy.title": "Datenschutzerklärung — MuStreamer",
      "meta.privacy.desc": "Datenschutz bei MuStreamer: Voller Schutz Ihrer Daten, kein Tracking, Anmeldedaten lokal auf Mac & iPhone gespeichert.",
      "meta.support.title": "Support & FAQ — MuStreamer",
      "meta.support.desc": "MuStreamer Hilfe-Center: Häufige Fragen, UPnP-Einrichtung, Feedback und Kontakt.",
      "meta.community.title": "Bewertungen & Vorschlagsforum — MuStreamer",
      "meta.community.desc": "Offizielles MuStreamer Bewertungs- & Vorschlagsforum: Bewertung abgeben, neue Hi-Fi-Funktionen vorschlagen und direkte Antworten vom Entwickler lesen.",
      "nav.features": "Funktionen",
      "nav.tools": "Hi-Fi-Tools",
      "nav.story": "Unsere Story",
      "nav.specs": "Spezifikationen",
      "nav.support": "Support",
      "nav.community": "Bewertungen & Forum",
      "nav.privacy": "Datenschutz",
      "nav.cta": "App laden",
      "nav.backToApp": "Zurück zur App",
      "nav.menu": "Menü",
      "hero.otherPlatforms": "Weitere Plattformen",
      "hero.title": "Neues Leben für Ihre Hi&#8209;Fi-Anlage.<br><span class=\"text-gradient\">Null klangliche Kompromisse.</span>",
      "hero.lead": "Spiele <strong>Qobuz</strong> und eigene Dateien mit bis zu <strong>24 Bit/192 kHz</strong> auf deinem UPnP-Streamer ab. Höre auch Live-Radio, Podcasts und Musik vom NAS im selben Player.",
      "hero.macPrevious": "Ältere Version",
      "hero.macRecommended": "DMG empfohlen",
      "hero.macCaption": "Mac Direct · 1.2.4 (15)",
      "hero.macStore": "Download (.dmg)",
      "hero.iosCaption": "Laden im",
      "hero.discoverBtn": "Funktionen entdecken",
      "hero.subtitle": "Verfügbar für <strong>macOS 14+</strong>, <strong>iOS &amp; iPadOS 17+</strong>, <strong>Windows 10/11 (64-Bit)</strong>, <strong>Android 8.0+</strong> und <strong>Linux x86_64</strong> &bull; UPnP / DLNA Bit-Perfect.",
      "hero.macTip": "<strong>Mac</strong> · Öffne die <code>.dmg</code> und ziehe MuStreamer Direct in den Ordner Programme. Im App-Menü kannst du nach Updates suchen. &bull; <strong>Windows</strong> entpacken Sie die <code>.zip</code> und starten <code>mustreamer.exe</code> (SmartScreen: <em>Weitere Informationen &rarr; Trotzdem ausführen</em>) &bull; <strong>Android</strong> öffnen Sie die <code>.apk</code> und erlauben Sie die Installation &bull; <strong>Linux</strong> machen Sie die <code>.AppImage</code> ausführbar und starten Sie sie, oder entpacken Sie das <code>.tar.gz</code> und starten <code>./mustreamer</code>.",
      "hero.comingSoon": "Jetzt verfügbar für <strong>Mac, iPhone, iPad, Windows &amp; Android</strong>!",
      "features.title": "Von Audiophilen für Audiophile entwickelt",
      "features.subtitle": "Alle Quellen und Technologien, um die Grenzen alter Protokolle zu überwinden und jede musikalische Nuance zu genießen.",
      "features.c7Title": "Weltweites Live-Radio (50.000+)",
      "features.c7Desc": "Sender aus 224 Ländern sowie audiophile Lossless-FLAC-Streams mit Live-Titelanzeige. Favoriten speichern, 6 Schnell-Presets P1–P6 belegen, eigene URLs hinzufügen und .M3U-Backups exportieren/importieren.",
      "features.c8Title": "Podcasts &amp; Tagesepisoden",
      "features.c8Desc": "Charts für Italien und weltweit, Sofortsuche und vollständiges Episoden-Streaming auf iPhone, Mac, AirPlay und UPnP-Streamern mit -15s / +30s Sprüngen und Lieblingsshows.",
      "features.c9Title": "Lokale Hi-Res-Dateien &amp; Studio-Engine",
      "features.c9Desc": "Durchsuchen Sie USB-Sticks, externe Laufwerke und Ordner auf Mac, iPhone und iPad und spielen Sie FLAC, WAV, AIFF, ALAC und MP3 direkt davon ab, ohne Kopieren, auch auf Ihrem Netzwerk-Streamer. Das neue Studio-Panel steuert per Tipp WAV Bit-Perfect, Natives FLAC, Max-Abtastrate (44,1–192 kHz) und RAM-Vorabpufferung.",
      "features.c1Title": "100% Bit-Perfect & Hi-Res",
      "features.c1Desc": "Audiodaten erreichen Ihre Anlage ohne Resampling, Bit-Reduktion oder Dynamikkompression. Bis zu 192 kHz / 24 Bit originalgetreu.",
      "features.c2Title": "Intelligente lokale Dekodierung",
      "features.c2Desc": "Bei Streamern mit schwächerer CPU (wie dem Naim Mu-so 1. Gen.) übernimmt Ihr Mac oder iPhone die Dekodierung und sendet einen stabilen, unterbrechungsfreien Stream.",
      "features.c3Title": "Qobuz integriert",
      "features.c3Desc": "Volle Hörfreiheit. Durchsuchen Sie riesige Kataloge, Studio-Master-Neuheiten und Favoriten direkt in der App.",
      "features.c4Title": "Erweitertes UPnP / DLNA",
      "features.c4Desc": "Sofortige Erkennung von Netzwerk-Streamern, All-in-One-Geräten und Wi-Fi-DACs. Prädiktiver Anti-Jitter-Puffer für WLAN-Netze.",
      "features.c5Title": "Equalizer & Klangkorrektur",
      "features.c5Desc": "Parametrischer 10-Band-Equalizer mit audiophilen Presets oder präziser Anpassung an Ihre Raumakustik.",
      "features.c6Title": "Hi-Fi Dark Interface",
      "features.c6Desc": "Klare Eleganz in Hi-Fi-Orange und Titanschwarz. Hochauflösende Cover und flüssige Bedienung.",
      "tools.badge": "Messlabor",
      "tools.title": "Präzisions-Tools inklusive",
      "tools.subtitle": "MuStreamer ist mehr als ein Player: Es bietet echte Akustik- und Kalibrierungswerkzeuge.",
      "tools.c1Title": "Analoges VU-Meter",
      "tools.c1Desc": "Nach internationalen Standards kalibrierte Ballistik. Überwachen Sie RMS-Pegel und Dynamikspitzen pro Kanal.",
      "tools.c2Title": "Spektrumanalysator (RTA)",
      "tools.c2Desc": "Visualisieren Sie Schallenergie von 20 Hz bis über 20.000 Hz und erkennen Sie Raummoden.",
      "tools.c3Title": "SPL-Schallpegelmesser",
      "tools.c3Desc": "Messen Sie den Schalldruck in dB(A) und dB(C) am Hörplatz über das Mikrofon Ihres Mac oder iPhone.",
      "tools.c4Title": "Rosa Rauschen & Tongenerator",
      "tools.c4Desc": "Erzeugen Sie rosa/weißes Rauschen oder Sinustöne (20 Hz – 20 kHz) zur Lautsprecher- und Subwoofer-Kalibrierung.",
      "story.badge": "Hinter den Kulissen",
      "story.title": "Warum MuStreamer entstand",
      "story.p1": "Als Besitzer eines bewährten All-in-One-Systems (des legendären <strong>Naim Mu-so</strong> der ersten Generation) begeisterte mich stets dessen Klang. Mit der Zeit zeigten sich jedoch drei Einschränkungen:",
      "story.li1": "<strong>Keine native Qobuz-Integration</strong>",
      "story.li2": "<strong>Instabile WLAN-Verbindung</strong> ohne Ethernet-Kabel beim WLAN der ersten Generation",
      "story.li3": "<strong>Ein älterer Prozessor</strong>, der bei schweren Hi-Res-Streams ins Stocken geriet",
      "story.p2": "Hochauflösendes Streaming funktionierte nur über UPnP – doch bestehende Apps waren oft langsam, instabil und veraltet.",
      "story.p3": "So entstand <strong>MuStreamer</strong>: modern, schnell und direkt aus Leidenschaft für guten Klang entwickelt – inklusive <em>analogem VU-Meter</em>, <em>Echtzeit-RTA</em>, <em>SPL-Pegelmesser</em> und <em>Signalgenerator</em> sowie Unterstützung für Qobuz.",
      "story.p4": "Zudem lässt sich wählen, ob Ihr Mac oder iPhone die Dekodierung übernimmt – um ältere Streamer komplett zu entlasten – oder der interne DAC. In beiden Fällen bleibt alles strikt <strong>Bit-Perfect</strong>.",
      "story.p5": "Ich hoffe, MuStreamer schenkt Ihrer Anlage neues Leben. Über Feedback im Einstellungsmenü freue ich mich jederzeit! 😊",
      "story.role": "Erfinder und Entwickler von MuStreamer",
      "specs.badge": "Datenblatt",
      "specs.title": "Kompatibilität & Spezifikationen",
      "specs.subtitle": "Alle technischen Details des MuStreamer-Ökosystems.",
      "specs.thParam": "Parameter",
      "specs.thSpec": "Unterstützte Spezifikation",
      "specs.r1Label": "Maximale Auflösung",
      "specs.r1Val": "<strong>24-Bit / 192 kHz</strong> (Hi-Res Studio Master Bit-Perfect)",
      "specs.r2Label": "Audioformate",
      "specs.r3Label": "Dienste &amp; Quellen",
      "specs.r3Val": "<strong>Qobuz</strong> (Hi-Res FLAC) &bull; <strong>50.000+ Live-Radios</strong> (inkl. FLAC) &bull; <strong>RSS-Podcasts</strong> &bull; <strong>Lokale Dateien</strong>",
      "specs.r4Label": "Ausgabeprotokoll",
      "specs.r4Val": "UPnP AV / DLNA MediaRenderer 1.0/2.0, AirPlay &amp; USB/Lokaler DAC (WAV Bit-Perfect / Natives FLAC)",
      "specs.r5Label": "Plattformen",
      "specs.r5Soon": "🪟 <strong>Windows 10/11 (64-Bit)</strong> &bull; 🤖 <strong>Android 8.0+</strong> — Jetzt verfügbar (v1.2)!",
      "specs.r6Label": "Sprachen &amp; Version",
      "specs.r6Val": "<strong>10 Sprachen</strong> (IT, EN, FR, DE, ES, PT, NL, JA, ZH) &bull; <strong>iPhone / iPad v1.2.1</strong> &bull; <strong>Mac v1.2.4</strong> &bull; <strong>Windows, Android &amp; Linux v1.2.3</strong>",
      "footer.home": "Startseite",
      "footer.privacy": "Datenschutz",
      "footer.support": "Support & Kontakt",
      "footer.copy": "&copy; 2026 MuStreamer. Alle Rechte vorbehalten.",
      "footer.disclaimer": "<em>Rechtlicher Hinweis & Marken:</em> Naim, Mu-so und Qobuz sind eingetragene Marken ihrer jeweiligen Eigentümer und dienen ausschließlich der Beschreibung der Kompatibilität. MuStreamer ist eine unabhängige App von Enthusiasten für die Hi-Fi-Community.",
      "privacy.badge": "Offizielles Dokument",
      "privacy.title": "Datenschutzerklärung",
      "privacy.updated": "Zuletzt aktualisiert: 24. Dezember 2026",
      "privacy.s1Title": "1. Unsere Datenschutz-Philosophie",
      "privacy.s1Text": "Ihre Hörgewohnheiten und Daten gehören nur Ihnen. <strong>MuStreamer sammelt, speichert auf externen Servern und verkauft KEINERLEI persönliche Daten oder Hörstatistiken an Dritte</strong>.",
      "privacy.s2Title": "2. Zugangsdaten (Qobuz)",
      "privacy.s2Intro": "Bei der Anmeldung in der App:",
      "privacy.s2Li1": "Authentifizierungs-Tokens werden <strong>direkt und verschlüsselt (HTTPS / TLS 1.3)</strong> mit den offiziellen Servern ausgetauscht.",
      "privacy.s2Li2": "Anmeldedaten verbleiben <strong>ausschließlich auf Ihrem Gerät</strong> im sicheren Systemspeicher (Apple Keychain auf macOS/iOS, Credential Manager unter Windows und Android Keystore mit AES-GCM).",
      "privacy.s2Li3": "Es fließen niemals Zugangsdaten über Drittserver.",
      "privacy.s3Title": "3. Lokales Netzwerk-Streaming (UPnP / DLNA)",
      "privacy.s3Text": "Die Gerätesuche via SSDP / UPnP erfolgt <strong>vollständig in Ihrem lokalen Netzwerk (LAN)</strong> ohne externe Datenübertragung.",
      "privacy.s4Title": "4. Mikrofon & SPL-Pegelmesser",
      "privacy.s4Text": "Das Mikrofon wird nur zur Echtzeit-Pegelmessung genutzt. <strong>Es werden keine Audiodaten gespeichert oder übertragen</strong>.",
      "privacy.s4bTitle": "5. Live-Radio, Podcasts & lokale Audiodateien",
      "privacy.s4bText": "Favorisierte Radiosender, P1–P6 Presets, eigene URLs und gespeicherte Podcasts verbleiben ausschließlich auf Ihrem Gerät. Audiostreams werden direkt zwischen Ihrem Gerät und dem jeweiligen Sender oder RSS-Feed ohne Zwischenserver aufgebaut. Beim Öffnen <strong>lokaler Audiodateien</strong> (FLAC, WAV, AIFF, ALAC, MP3) greift MuStreamer nur über die sicheren Berechtigungen der Apple Sandbox / Dateien-App zu: Keine lokale Datei wird jemals hochgeladen oder nach außen geteilt.",
      "privacy.new6Title": "6. Kamera und Scannen von CDs und Schallplatten (iPhone, iPad und Mac)",
      "privacy.new6Text": "Die Kamera wird nur eingeschaltet, wenn Sie eine CD oder Schallplatte scannen, um den Strichcode oder den Text auf dem Cover zu lesen. Die Erkennung erfolgt auf Ihrem Gerät: <strong>Bilder werden weder gespeichert noch gesendet</strong>. Um das Album zu finden, sendet MuStreamer nur den Strichcode oder die gelesenen Wörter an Qobuz. Kennt Qobuz den Code nicht, fragt MuStreamer bei MusicBrainz nach, einer öffentlichen Musikdatenbank.",
      "privacy.new7Title": "7. Hörtagebuch, MuWrapped und Musikpass (iPhone, iPad und Mac)",
      "privacy.new7Text": "Bewertungen, Notizen und Daten im Hörtagebuch bleiben <strong>ausschließlich auf Ihrem Gerät</strong> und Sie können sie jederzeit löschen. Auch die Statistiken von MuWrapped und Musikpass, die ausgeschaltet sind, bis Sie sie aktivieren, bleiben auf dem Gerät. Bewertungen und Notizen gelangen nur dann zu MuAI, wenn Sie die entsprechende Option einschalten: Dann gehen sie an den von Ihnen gewählten KI-Dienst, ohne Datum und ohne Namen des Streamers. Wenn Sie im Musikpass das Land eines Künstlers suchen, sendet MuStreamer nur dessen Namen an MusicBrainz.",
      "privacy.new8Title": "8. Fotos, Songtexte, Podcasts und Radio: womit sich die App verbindet",
      "privacy.new8Text": "Um Künstlerfotos, Songtexte, Podcasts und Radiosender anzuzeigen, sucht die App öffentliche Informationen bei externen Diensten: Deezer (Künstlerfotos), LRCLIB (Songtexte), iTunes von Apple (Podcasts und Cover), Radio Browser (Senderverzeichnis), Wikipedia und MusicBrainz (Informationen zu Künstlern). Sie erhalten nur, was für die Suche nötig ist, etwa Titel und Künstler, sowie Ihre IP-Adresse, wie bei jeder Internetverbindung. <strong>MuStreamer sendet ihnen weder Ihren Namen noch Ihr Konto oder Ihren Hörverlauf.</strong>",
      "privacy.s5Title": "9. Kein Tracking und keine Drittanbieter-Cookies",
      "privacy.s5Text": "Die App enthält weder Werbe-Tracker noch Google Analytics oder Analyse-Bibliotheken Dritter.",
      "privacy.s6Title": "10. Kontakt zum Datenschutz",
      "privacy.s6Text": "Bei Fragen erreichen Sie uns unter: <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a> oder über unsere <a href=\"support.html\" style=\"color: var(--accent-light); text-decoration: underline;\">Support-Seite</a>.",
      "support.badge": "Hilfe & Community",
      "support.title": "Support & Häufige Fragen",
      "support.subtitle": "Benötigen Sie Hilfe bei der Einrichtung? Hier finden Sie Antworten und Kontaktmöglichkeiten.",
      "support.q1Title": "1. Wie verbinde ich meinen Streamer oder Naim Mu-so mit MuStreamer?",
      "support.q1Text": "Stellen Sie sicher, dass Mac, iPhone, iPad, Windows-PC oder Android-Gerät mit <strong>demselben WLAN oder Ethernet</strong> verbunden sind wie der Streamer. MuStreamer erkennt Geräte per Multi-NIC SSDP/UPnP automatisch und zeigt in der Diagnose Ethernet vs. WLAN an.",
      "support.q2Title": "2. Wie funktionieren die 3 Modi: Reines FLAC, Cloud Direkt und Lokales WAV?",
      "support.q2Text": "Im Panel <em>Diagnose &amp; Audio-Engine</em> (auf Apple, Windows und Android) wählen Sie aus <strong>3 audiophilen Modi</strong>:<br>&bull; <strong>Lokales WAV (LPCM + 64-Bit-DSP)</strong>: Decodiert im RAM, wendet 64-Bit-EQ, Crossfeed &amp; Phase an und liefert unkomprimiertes WAV mit HTTP-Range-Seek.<br>&bull; <strong>Reines FLAC (Pass-Through)</strong>: Byte-für-Byte HTTP-Brücke bis 24-Bit/192 kHz ohne Neucodierung.<br>&bull; <strong>Cloud Direkt (Zero-Proxy)</strong>: Übergibt die verifizierte CDN-URL direkt an den Streamer.",
      "support.q3Title": "3. Ist Bit-Perfect immer garantiert?",
      "support.q3Text": "Ja. MuStreamer führt kein unerwünschtes Resampling durch; 24-Bit / 96–192 kHz bleiben bitgenau erhalten.",
      "support.q4Title": "4. Welche Abos werden für Qobuz benötigt?",
      "support.q4Text": "Sie können sich mit Ihrem normalen Qobuz-Abo (Studio/Sublime) anmelden. <strong>50.000+ Live-Radios</strong>, <strong>Podcasts</strong> und die Wiedergabe <strong>lokaler Audiodateien</strong> funktionieren dagegen <strong>kostenlos und ganz ohne Abo</strong>.",
      "support.q5NewTitle": "5. Was ist neu in Apple v1.1 und Windows / Android v1.2?",
      "support.q5NewText": "Mit <strong>MuStreamer v1.1 (macOS / iOS / iPadOS)</strong> und <strong>v1.2 (Windows 10/11 &amp; Android)</strong>:<br>&bull; <strong>Volle Unterstützung für Windows 10/11 &amp; Android</strong>: dunkle Liquid-Glass-UI, Multi-NIC UPnP/DLNA, 3 Streaming-Modi, VU-Meter, FFT, 64-Bit-DSP und feine <code>&plusmn;5%</code> Lautstärkeschritte.<br>&bull; <strong>Live-Radio &amp; Podcasts</strong>: 50.000+ Sender (inkl. FLAC Lossless), 6 Presets P1–P6, <code>.M3U</code>-Export/Import und RSS-Podcasts.<br>&bull; <strong>Lokale Dateien &amp; Sofort-Seek</strong>: direkte Wiedergabe von <code>FLAC, WAV, AIFF, ALAC, MP3</code> mit HTTP Range Seek &amp; Ethernet/WLAN-Telemetrie.",
      "support.q5Title": "6. Wie kann ich einen Vorschlag senden oder ein Problem melden?",
      "support.q5Text": "Über <strong>Feedback senden</strong> in den App-Einstellungen oder per E-Mail an <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a>.",
      "support.bannerTitle": "Noch Fragen?",
      "support.bannerText": "Wir antworten jedem Hi-Fi-Enthusiasten schnell und persönlich.",
      "support.bannerBtn": "Per E-Mail kontaktieren",
      "community.badge": "Audiophile Community • Forum & Bewertungen",
      "community.title": "Bewertungen, Vorschläge & Forum",
      "community.subtitle": "Dieser Bereich gehört allen MuStreamer-Nutzern: Bewerte deine Hi-Fi-Anlage, schlage neue Funktionen vor oder starte eine Diskussion. Jede Nachricht geht direkt an den Entwickler; Bewertungen werden hier erst nach einer Prüfung veröffentlicht.",
      "community.appStoreBtn": "★ Auch im App Store bewerten",
      "community.formTitle": "Bewertung oder Vorschlag schreiben",
      "community.formSubtitle": "Deine Nachricht wird sofort per E-Mail an Gianluca (Entwickler von MuStreamer) gesendet und mit offizieller Antwort veröffentlicht.",
      "community.emailAlertTag": "🔔 E-Mail-Benachrichtigung Aktiv",
      "community.lblName": "Dein Name oder Nickname *",
      "community.lblEmail": "Deine E-Mail (für Antwort-Benachrichtigung) *",
      "community.lblSetup": "Deine Hi-Fi-Anlage / dein Streamer (optional)",
      "community.lblCategory": "Beitragstyp",
      "community.catReview": "⭐ Hörerlebnis-Bewertung",
      "community.catSuggestion": "💡 Funktionsvorschlag",
      "community.catQuestion": "🎧 Technische Frage / UPnP-Setup",
      "community.catBug": "🐛 Fehler melden",
      "community.lblRating": "Gesamtbewertung",
      "community.lblTitle": "Titel der Bewertung oder des Threads *",
      "community.lblMessage": "Deine Nachricht *",
      "community.submitBtn": "Veröffentlichen & Entwickler benachrichtigen",
      "community.formPrivacyNote": "Deine E-Mail wird niemals öffentlich angezeigt; sie dient nur zur Benachrichtigung bei Antworten von Gianluca.",
      "community.threadsTitle": "Community-Diskussionen & Bewertungen",
      "community.threadsBadge": "Offizielle Antworten Aktiv",
      "community.devBadge": "👨‍💻 Gianluca • Gründer & Entwickler von MuStreamer",
      "nav.platforms": "Windows, Android &amp; Linux",
      "hero.winCaption": "Kostenlos für PC",
      "hero.winStore": "Windows (.zip)",
      "hero.andCaption": "Kostenloser APK-Download",
      "hero.andStore": "Android (.apk)",
      "hero.linCaption": "Kostenlos laden",
      "hero.linStore": "Linux (AppImage)",
      "plat.badge": "Großes Release • Komplettes Ökosystem",
      "plat.title": "Jetzt auch für <span class=\"text-gradient\">Windows, Android &amp; Linux</span> verfügbar",
      "plat.subtitle": "Die komplette 24-Bit/192-kHz-Bit-Perfect-Engine, die 3 audiophilen Modi und alle Studio-Messinstrumente kommen neben Mac, iPhone und iPad jetzt auch auf Windows-PCs, Linux-PCs sowie Android-Smartphones und -Tablets.",
      "plat.winTag": "WINDOWS DESKTOP • 64-BIT",
      "plat.winTitle": "MuStreamer für Windows Desktop",
      "plat.winDesc": "Steuern Sie Ihre Hi-Fi-Anlage direkt vom Windows-PC – im dunklen Liquid-Glass-Design mit Multi-NIC SSDP-Erkennung (Ethernet + Wi-Fi) und lokalem Lossless-HTTP-Proxy.",
      "plat.winB1": "3 Modi: <strong>Reines FLAC</strong> (Pass-Through), <strong>Cloud Direkt</strong> und <strong>Lokales WAV + 64-Bit-DSP</strong>",
      "plat.winB2": "Automatische Multi-Adapter-LAN/VPN-Erkennung mit Ethernet-Diagnose &amp; Live-Ping",
      "plat.winB3": "Vintage-VU-Meter, FFT-Spektrum, Dynamic Range (DR), 10-Band-EQ &amp; Desktop-Mini-Player",
      "plat.winBtn": "Windows v1.2.3 laden (.zip)",
      "plat.winReq": "x64 Nativ • UPnP / DLNA",
      "plat.andTag": "HI-RES ANDROID APP",
      "plat.andTitle": "MuStreamer für Android-Smartphones &amp; -Tablets",
      "plat.andDesc": "Qobuz Studio Master, 50.000+ FLAC-Radiosender, Podcasts und lokale Dateien immer dabei – mit 24-Bit/192 kHz Bit-Perfect-Streaming an Naim Mu-so und jeden UPnP-Streamer.",
      "plat.andB1": "Präzise Hardware-Lautstärkeschritte in <strong>&plusmn;5%</strong> &amp; Sofortiges HTTP-Range-Seeking",
      "plat.andB2": "Lückenlose Gapless-Queue, Hi-Res-Cover und 6 Radio-Direktspeicher P1–P6",
      "plat.andB3": "Echtzeit-WLAN-Jitter-Überwachung &amp; Ethernet/Wi-Fi-Link-Diagnose des Streamers",
      "plat.andBtn": "Android-APK v1.2.2 laden (.apk)",
      "plat.andReq": "Smartphones &amp; Tablets",
      "plat.linTag": "LINUX-DESKTOP • X86_64",
      "plat.linTitle": "MuStreamer für Linux-PCs",
      "plat.linDesc": "Dieselbe Desktop-App unter Ubuntu, Debian und Linux Mint: GStreamer-Audio-Engine, USB-DAC-Erkennung, USB-Sticks und externe Laufwerke für Lokale Dateien, dunkles GTK-Fenster.",
      "plat.linB1": "Portable AppImage oder <strong>.tar.gz</strong>-Archiv, keine Installation nötig",
      "plat.linB2": "3 Modi: <strong>Reines FLAC</strong>, <strong>Cloud Direkt</strong> und <strong>Lokales WAV + 64-Bit-DSP</strong> zu UPnP/DLNA- und OpenHome-Streamern",
      "plat.linB3": "Vollbild-Hi-Fi-Display (<strong>F11</strong>), 10 Sprachen und automatische Tests unter Ubuntu 24.04",
      "plat.linBtn": "Linux v1.2.3 herunterladen (.AppImage)",
      "plat.linTar": "oder .tar.gz",
      "plat.linReq": "Ubuntu 24.04+ / Debian 13+ • x86_64",
      "modal.contactBtn": "Link / Support anfordern",
      "modal.guideBtn": "Anleitung &amp; FAQ",
      "modal.winTitle": "MuStreamer v1.2 für Windows Desktop",
      "modal.winBody": "Das Windows 10/11 (64-Bit) Release v1.2 wird als .zip-Archiv heruntergeladen: Ordner entpacken und mustreamer.exe starten (bei SmartScreen: Weitere Informationen -> Trotzdem ausführen). Enthält Multi-NIC UPnP, 3 Bit-Perfect-Modi und Studio-Tools.",
      "modal.winReqs": "<strong>Systemanforderungen:</strong> Windows 10 / 11 (x64) &bull; Lokales WLAN oder Ethernet zum UPnP/DLNA-Streamer",
      "modal.andTitle": "MuStreamer v1.2 für Android",
      "modal.andBody": "Android v1.2 steht direkt als signierte .apk-Datei auf dieser Website zum Download bereit: 24-Bit/192 kHz Bit-Perfect für Naim Mu-so &amp; UPnP/DLNA, ±5%-Lautstärke, HTTP-Range-Seek, 50.000+ FLAC-Radios und WLAN-Diagnose.",
      "modal.andReqs": "<strong>Systemanforderungen:</strong> Android 8.0+ (ARM64) &bull; Smartphone oder Tablet im lokalen WLAN"
    },
    "es": {
      "meta.muroom.title": "MuRoom — ¿Cómo suena tu sala? | MuStreamer",
      "meta.muroom.desc": "MuRoom es el espacio de MuStreamer dedicado a la acústica de tu hogar. Recrea tu sala, coloca el equipo y compara distintas distribuciones en 3D.",
      "mr.new": "Novedad",
      "mr.question": "¿Cómo suena tu sala<em>?</em>",
      "mr.lead": "Indica las dimensiones de tu sala. MuRoom te sugiere dónde colocar los altavoces y dónde sentarte para escuchar mejor.",
      "mr.discover": "Descubre MuRoom",
      "mr.intro": "Antes de mover el sofá, prueba aquí.",
      "mr.summary": "MuRoom es el espacio de MuStreamer dedicado a la acústica de tu hogar. Recrea tu sala, coloca el equipo y compara distintas distribuciones en 3D.",
      "mr.tour": "Cómo funciona",
      "mr.draw": "Dibuja tu salón.",
      "mr.drawText": "Introduce la anchura, la profundidad y la altura. Añade puertas, ventanas, alfombras y muebles. Coloca los altavoces en el plano y marca desde dónde escuchas.",
      "mr.plan": "Plano 2D",
      "mr.view": "Sala 3D",
      "mr.compare": "¿Qué cambiarías?",
      "mr.compareText": "Si el sofá está pegado a la pared, los graves pueden resultar excesivos. Pide a MuRoom que mejore la sala para ver dónde moverlo y por qué. Prueba la sugerencia en el modelo y luego escucha una canción que conozcas bien.",
      "mr.demo": "Prueba en el plano",
      "mr.move": "Desplázate por el sofá y observa la distancia a cada altavoz. En el centro las dos distancias son iguales. Esta demo muestra la geometría de una sala de ejemplo.",
      "mr.seat": "Punto de escucha",
      "mr.left": "Altavoz izquierdo",
      "mr.right": "Altavoz derecho",
      "mr.center": "Volver al centro",
      "mr.more": "Más allá del plano",
      "mr.build": "¿Puedo dejar algunos muebles en su sitio?",
      "mr.buildText": "Sí. Puedes partir de una sala vacía o de la distribución actual, mantener los muebles en su sitio y elegir entre música, televisión o ambas.",
      "mr.gear": "¿Cómo añado mi equipo?",
      "mr.gearText": "Añade las fuentes, el amplificador y los altavoces en la sección del equipo. MuRoom compara las características del amplificador y los altavoces para ayudarte a comprobar su compatibilidad.",
      "mr.ai": "¿Qué puedo preguntarle a MuAI?",
      "mr.aiText": "Por ejemplo, «¿Cómo reduzco los graves sin mover el sofá?». Tras configurar MuAI, puedes comentar las propuestas para tu sala y fijar un presupuesto para posibles compras.",
      "mr.listen": "¿Cómo puedo probar el resultado de oído?",
      "mr.listenText": "Usa la escucha guiada con tus canciones. Comprueba si la voz está centrada, si distingues las notas graves, qué profundidad tiene la escena y si los agudos te cansan. Tus respuestas ayudan a MuRoom a proponer ajustes.",
      "mr.mic": "¿Necesito un micrófono?",
      "mr.micText": "Las estimaciones se basan en el modelo. Para compararlas con una medición real, elige la medición con micrófono. Al iniciar la prueba, el Mac reproduce un barrido de 20 Hz a 20 kHz durante cinco segundos. Después puedes consultar la respuesta en frecuencia y el tiempo de reverberación.",
      "mr.start": "Abre MuRoom en tu Mac.",
      "mr.startText": "En MuStreamer para Mac Direct, elige MuRoom en la barra lateral. Si está oculto, puedes volver a activarlo en los ajustes.",
      "mr.download": "Descargar para Mac",
      "signal.badge": "RUTA DE SEÑAL BIT-PERFECT",
      "signal.title": "Tres rutas bit-perfect hasta tu streamer",
      "signal.subtitle": "Elige cómo viaja el audio entre la fuente, tu dispositivo y el streamer: las muestras llegan al DAC hasta 24 bits / 192 kHz sin remuestreo.",
      "signal.switchAria": "Modo de envío al streamer",
      "signal.diagramAria": "Esquema animado de la ruta de señal desde la fuente hasta el streamer",
      "signal.modeWav": "WAV Local",
      "signal.modeFlac": "FLAC Puro",
      "signal.modeCloud": "Cloud Directo",
      "signal.svgSource": "Qobuz, radio, archivos",
      "signal.svgSourceMeta": "hasta 24 bits / 192 kHz",
      "signal.svgDevice": "Tu dispositivo",
      "signal.svgStreamer": "Tu streamer",
      "signal.svgStreamerMeta": "DAC y altavoces",
      "signal.svgDevWav": "decodifica + DSP 64 bits",
      "signal.svgDevFlac": "puente HTTP byte a byte",
      "signal.svgDevCloud": "envía solo la dirección",
      "signal.svgWireWav": "WAV LPCM 24/192",
      "signal.svgWireFlac": "FLAC original 1:1",
      "signal.svgWireCloudArc": "HTTPS del servicio",
      "signal.svgWireCloudCtrl": "solo la dirección",
      "signal.bestWav": "IDEAL PARA STREAMERS ANTIGUOS Y DSP 64 BITS",
      "signal.bestFlac": "BIT-PERFECT POR DEFECTO • RED LIGERA",
      "signal.bestCloud": "IDEAL PARA STREAMERS MODERNOS Y BATERÍA",
      "signal.descWav": "<strong>WAV Local:</strong> tu dispositivo decodifica FLAC a WAV LPCM bit-perfect (con DSP 64 bits, EQ y crossfeed opcionales) y lo envía listo al streamer. Útil para streamers antiguos o lentos como el Naim Mu-so 1.ª gen.",
      "signal.descFlac": "<strong>FLAC Puro:</strong> el archivo FLAC original pasa intacto byte a byte mediante un puente HTTP transparente (sin decodificar ni usar búfer RAM) y decodifica directamente el DAC del streamer.",
      "signal.descCloud": "<strong>Cloud Directo:</strong> tu dispositivo envía solo la dirección y el streamer descarga directamente desde Qobuz por HTTPS (con cambio automático al puente FLAC en modelos solo HTTP). Puedes apagar el teléfono.",
      "community.emptyTitle": "Las primeras reseñas llegarán de vosotros",
      "community.emptyText": "Aquí solo se publican <strong>reseñas reales</strong> de personas que usan MuStreamer, enviadas con el formulario de arriba y aprobadas por el desarrollador. Ninguna reseña se inventa ni se modifica. ¿Usas MuStreamer? ¡Cuéntanos tu experiencia!",
      "community.emptyCta": "Escribe tu reseña",
      "notice.short": "TIDAL suspendido",
      "notice.hide": "Ocultar aviso",
      "notice.tidal": "<strong>El soporte de TIDAL está suspendido temporalmente.</strong> Estamos trabajando en una integración oficial con TIDAL. Qobuz, las Radios en Vivo, los Podcasts y los Archivos Locales funcionan con normalidad.",
      "notice.close": "Cerrar aviso",
      "meta.index.title": "MuStreamer 1.2 - Streaming Audiófilo Bit-Perfect para Mac, iPhone, Windows y Android",
      "meta.index.desc": "MuStreamer ya disponible en Mac, iPhone, iPad, Windows 10/11 y Android: streaming Bit-Perfect 24-bit/192 kHz, 3 modos (FLAC Puro, Cloud Directo, WAV Local), Qobuz, 50.000+ Radios FLAC, Podcasts y herramientas Hi-Fi.",
      "meta.privacy.title": "Política de Privacidad — MuStreamer",
      "meta.privacy.desc": "Política de privacidad de MuStreamer: respeto total por tus datos, sin rastreo, credenciales guardadas localmente.",
      "meta.support.title": "Soporte & FAQ — MuStreamer",
      "meta.support.desc": "Centro de ayuda de MuStreamer: preguntas frecuentes, conexión UPnP y contacto.",
      "meta.community.title": "Reseñas y Foro de Sugerencias — MuStreamer",
      "meta.community.desc": "Foro oficial de Reseñas y Sugerencias de MuStreamer: deja una valoración con estrellas, propón funciones Hi-Fi y lee las respuestas directas del desarrollador.",
      "nav.features": "Características",
      "nav.tools": "Herramientas Hi-Fi",
      "nav.story": "Nuestra Historia",
      "nav.specs": "Especificaciones",
      "nav.support": "Soporte",
      "nav.community": "Reseñas y Foro",
      "nav.privacy": "Privacidad",
      "nav.cta": "Descargar App",
      "nav.backToApp": "Volver a la App",
      "nav.menu": "Menú",
      "hero.otherPlatforms": "Otras plataformas",
      "hero.title": "Nueva vida para tu equipo Hi&#8209;Fi.<br><span class=\"text-gradient\">Cero compromisos sonoros.</span>",
      "hero.lead": "Escucha <strong>Qobuz</strong> y tus archivos hasta <strong>24 bits/192 kHz</strong> en tu reproductor UPnP. Disfruta también de radio en directo, podcasts y música de tu NAS.",
      "hero.macPrevious": "Versión anterior",
      "hero.macRecommended": "DMG recomendado",
      "hero.macCaption": "Mac Direct · 1.2.4 (15)",
      "hero.macStore": "Descargar (.dmg)",
      "hero.iosCaption": "Descárgalo en",
      "hero.discoverBtn": "Descubrir Funciones",
      "hero.subtitle": "Disponible para <strong>macOS 14+</strong>, <strong>iOS y iPadOS 17+</strong>, <strong>Windows 10/11 (64-bit)</strong>, <strong>Android 8.0+</strong> y <strong>Linux x86_64</strong> &bull; UPnP / DLNA Bit-Perfect.",
      "hero.macTip": "<strong>Mac</strong> · Abre el <code>.dmg</code> y arrastra MuStreamer Direct a Aplicaciones. Busca actualizaciones en el menú de la app. &bull; <strong>Windows</strong> extrae el <code>.zip</code> y ejecuta <code>mustreamer.exe</code> (SmartScreen: <em>Más información &rarr; Ejecutar de todas formas</em>) &bull; <strong>Android</strong> abre el <code>.apk</code> y permite la instalación &bull; <strong>Linux</strong> haz ejecutable el <code>.AppImage</code> y ábrelo, o extrae el <code>.tar.gz</code> y ejecuta <code>./mustreamer</code>.",
      "hero.comingSoon": "¡Ya disponible en <strong>Mac, iPhone, iPad, Windows y Android</strong>!",
      "features.title": "Diseñado por y para Audiófilos",
      "features.subtitle": "Todas las fuentes y tecnologías necesarias para superar los límites de los protocolos antiguos y disfrutar cada matiz musical.",
      "features.c7Title": "Radio en Vivo Mundial (50.000+)",
      "features.c7Desc": "Emisoras de 224 países y flujos audiófilos FLAC lossless con títulos en directo. Guarda Favoritas, configura 6 Presets rápidos P1–P6, añade URL personalizadas y exporta/importa copias .M3U.",
      "features.c8Title": "Podcasts y Episodios del Día",
      "features.c8Desc": "Listas de Italia y del Mundo, búsqueda instantánea y streaming íntegro de episodios en iPhone, Mac, AirPlay y streamers UPnP con saltos rápidos de -15s / +30s y programas favoritos.",
      "features.c9Title": "Archivos Locales Hi-Res y Motor Estudio",
      "features.c9Desc": "Explora memorias USB, discos externos y carpetas en Mac, iPhone y iPad, y reproduce FLAC, WAV, AIFF, ALAC y MP3 directamente desde ellos, sin copiarlos, también en tu streamer de red. El nuevo panel de estudio ajusta con un toque WAV Bit-Perfect, FLAC Nativo, frecuencia máx. (44.1–192 kHz) y Pre-buffering RAM.",
      "features.c1Title": "100% Bit-Perfect & Hi-Res",
      "features.c1Desc": "Los datos de audio llegan al equipo sin remuestreo ni compresión. Frecuencias hasta 192 kHz y 24 bits fieles al máster.",
      "features.c2Title": "Decodificación Local Inteligente",
      "features.c2Desc": "Si tu streamer tiene un procesador antiguo (como el Naim Mu-so 1ª gen.), delega la decodificación al Mac o iPhone para un streaming fluido y sin cortes.",
      "features.c3Title": "Qobuz Integrados",
      "features.c3Desc": "Libertad total. Accede a catálogos inmensos, novedades Studio Master y tus favoritos sin salir de la app.",
      "features.c4Title": "Protocolo UPnP / DLNA Extendido",
      "features.c4Desc": "Detección instantánea de streamers en red y DAC Wi-Fi con búfer predictivo anti-jitter.",
      "features.c5Title": "Ecualizador y Corrección de audio",
      "features.c5Desc": "Ecualizador paramétrico de 10 bandas con ajustes preestablecidos o calibración milimétrica para tu sala.",
      "features.c6Title": "Interfaz Hi-Fi Dark",
      "features.c6Desc": "Elegancia en naranja Hi-Fi y negro titanio, portadas en alta resolución y controles fluidos.",
      "tools.badge": "Laboratorio de Medición",
      "tools.title": "Suite de Herramientas de Precisión",
      "tools.subtitle": "MuStreamer integra verdaderos instrumentos de análisis y calibración acústica.",
      "tools.c1Title": "Vúmetro Analógico",
      "tools.c1Desc": "Balística calibrada según estándares internacionales para controlar RMS y picos dinámicos.",
      "tools.c2Title": "Analizador de Espectro (RTA)",
      "tools.c2Desc": "Visualiza la energía sonora de 20 Hz a más de 20.000 Hz y detecta resonancias de sala.",
      "tools.c3Title": "Sonómetro SPL en Punto de Escucha",
      "tools.c3Desc": "Mide la presión sonora en dB(A) y dB(C) con el micrófono de tu Mac o iPhone.",
      "tools.c4Title": "Generador de Ruido Rosa y Tonos",
      "tools.c4Desc": "Emite ruido rosa, blanco o tonos senoidales (20 Hz - 20 kHz) para ajustar altavoces y subwoofer.",
      "story.badge": "Entre bastidores",
      "story.title": "Por qué nació MuStreamer",
      "story.p1": "Como usuario de un sistema Todo-en-Uno ya veterano (el mítico <strong>Naim Mu-so</strong> de primera generación), siempre admiré su sonido, aunque con el tiempo surgieron tres grandes límites:",
      "story.li1": "<strong>Falta de integración nativa con Qobuz</strong>",
      "story.li2": "<strong>Estabilidad Wi-Fi irregular</strong> al depender del Wi-Fi de primera generación",
      "story.li3": "<strong>Un procesador interno ya justo</strong> para mover archivos Hi-Res pesados sin cortes",
      "story.p2": "La única vía era UPnP, pero las apps existentes resultaban lentas, inestables y anticuadas.",
      "story.p3": "Así nació <strong>MuStreamer</strong>: moderna, rápida e ideada para audiófilos, con <em>Vúmetro analógico</em>, <em>RTA en tiempo real</em>, <em>sonómetro SPL</em> y <em>generador de señales</em>, integrando Qobuz.",
      "story.p4": "Además permite elegir entre decodificación en Mac/iPhone —liberando al equipo— o en el DAC interno, siempre en modo <strong>Bit-Perfect</strong>.",
      "story.p5": "Espero que MuStreamer dé nueva vida a vuestros equipos. Podéis enviar vuestras ideas desde Ajustes (¡todo feedback es bienvenido! 😊).",
      "story.role": "Creador y Desarrollador de MuStreamer",
      "specs.badge": "Ficha Técnica",
      "specs.title": "Compatibilidad y Especificaciones",
      "specs.subtitle": "Detalles técnicos del ecosistema MuStreamer.",
      "specs.thParam": "Parámetro",
      "specs.thSpec": "Especificación Soportada",
      "specs.r1Label": "Resolución Máxima",
      "specs.r1Val": "<strong>24-bit / 192 kHz</strong> (Hi-Res Studio Master Bit-Perfect)",
      "specs.r2Label": "Formatos de Audio",
      "specs.r3Label": "Servicios y Fuentes",
      "specs.r3Val": "<strong>Qobuz</strong> (Hi-Res FLAC) &bull; <strong>50.000+ Radios en Vivo</strong> (incl. FLAC) &bull; <strong>Podcasts RSS</strong> &bull; <strong>Archivos Locales</strong>",
      "specs.r4Label": "Protocolo de Salida",
      "specs.r4Val": "UPnP AV / DLNA MediaRenderer 1.0/2.0, AirPlay y DAC USB/Local (WAV Bit-Perfect / FLAC Nativo)",
      "specs.r5Label": "Plataformas",
      "specs.r5Soon": "🪟 <strong>Windows 10/11 (64-bit)</strong> &bull; 🤖 <strong>Android 8.0+</strong> — ¡Ya disponibles (v1.2)!",
      "specs.r6Label": "Idiomas y Versión",
      "specs.r6Val": "<strong>10 idiomas</strong> (IT, EN, FR, DE, ES, PT, NL, JA, ZH) &bull; <strong>iPhone / iPad v1.2.1</strong> &bull; <strong>Mac v1.2.4</strong> &bull; <strong>Windows, Android y Linux v1.2.3</strong>",
      "footer.home": "Inicio",
      "footer.privacy": "Política de Privacidad",
      "footer.support": "Soporte y Contacto",
      "footer.copy": "&copy; 2026 MuStreamer. Todos los derechos reservados.",
      "footer.disclaimer": "<em>Nota Legal y Marcas:</em> Naim, Mu-so y Qobuz son marcas registradas de sus respectivos propietarios, citadas únicamente con fines descriptivos y de compatibilidad.",
      "privacy.badge": "Documento Oficial",
      "privacy.title": "Política de Privacidad",
      "privacy.updated": "Última actualización: 24 de diciembre de 2026",
      "privacy.s1Title": "1. Nuestra filosofía de Privacidad",
      "privacy.s1Text": "<strong>MuStreamer NO recopila, NO almacena en servidores remotos y NO vende ningún dato personal o estadística de escucha a terceros</strong>.",
      "privacy.s2Title": "2. Credenciales (Qobuz)",
      "privacy.s2Intro": "Al iniciar sesión en Qobuz:",
      "privacy.s2Li1": "Los tokens se intercambian <strong>directamente y cifrados (HTTPS / TLS 1.3)</strong> con los servidores oficiales.",
      "privacy.s2Li2": "Tus credenciales se guardan <strong>exclusivamente en tu dispositivo</strong> mediante el almacén seguro del sistema (Llavero de Apple, Credential Manager en Windows y Android Keystore con AES-GCM).",
      "privacy.s2Li3": "Ningún dato pasa por servidores propios o intermediarios.",
      "privacy.s3Title": "3. Streaming en Red Local (UPnP / DLNA)",
      "privacy.s3Text": "La búsqueda de dispositivos ocurre <strong>íntegramente en tu red local (LAN)</strong> sin enviar información al exterior.",
      "privacy.s4Title": "4. Micrófono y Sonómetro (SPL)",
      "privacy.s4Text": "<strong>No se graba, guarda ni transmite ningún audio</strong>: se calcula al instante en memoria y se descarta de inmediato.",
      "privacy.s4bTitle": "5. Radio en Vivo, Podcasts y Archivos de Audio Locales",
      "privacy.s4bText": "Tus emisoras favoritas, Presets P1–P6, URL personalizadas y Podcasts guardados se almacenan exclusivamente en tu dispositivo. Los flujos de audio se conectan directamente desde tu dispositivo a la emisora o feed RSS elegido, sin servidores intermediarios. Al abrir <strong>Archivos de Audio Locales</strong> (FLAC, WAV, AIFF, ALAC, MP3), MuStreamer solo accede a ellos mediante los permisos seguros del Sandbox de Apple / app Archivos: ningún archivo local se sube ni comparte jamás al exterior.",
      "privacy.new6Title": "6. Cámara y escaneo de CD y vinilos (iPhone, iPad y Mac)",
      "privacy.new6Text": "La cámara se enciende solo cuando escaneas un disco, para leer el código de barras o el texto de la portada. El reconocimiento se hace en tu dispositivo: <strong>las imágenes no se guardan ni se envían</strong>. Para encontrar el álbum, MuStreamer envía a Qobuz solo el código de barras o las palabras leídas. Si Qobuz no conoce el código, MuStreamer lo consulta en MusicBrainz, una base de datos musical pública.",
      "privacy.new7Title": "7. Diario de escucha, MuWrapped y Pasaporte musical (iPhone, iPad y Mac)",
      "privacy.new7Text": "Las valoraciones, notas y fechas del Diario se quedan <strong>solo en tu dispositivo</strong> y puedes borrarlas cuando quieras. Las estadísticas de MuWrapped y del Pasaporte musical, desactivadas hasta que las actives, también se quedan en el dispositivo. Las valoraciones y notas llegan a MuAI solo si activas la opción correspondiente: en ese caso se envían al servicio de IA que hayas elegido, sin fechas ni el nombre del streamer. Cuando buscas en el Pasaporte el país de un artista, MuStreamer envía a MusicBrainz solo su nombre.",
      "privacy.new8Title": "8. Fotos, letras, pódcasts y radio: a quién se conecta la app",
      "privacy.new8Text": "Para mostrar fotos de artistas, letras, pódcasts y radios, la app busca información pública en servicios externos: Deezer (fotos de artistas), LRCLIB (letras), iTunes de Apple (pódcasts y portadas), Radio Browser (directorio de radios), Wikipedia y MusicBrainz (información sobre artistas). Reciben solo lo necesario para la búsqueda, como el título y el artista, y tu dirección IP, como en cualquier conexión a internet. <strong>MuStreamer no les envía tu nombre, tu cuenta ni tu historial de escucha.</strong>",
      "privacy.s5Title": "9. Sin Rastreo ni Cookies de Terceros",
      "privacy.s5Text": "La app no incluye rastreadores publicitarios ni bibliotecas de análisis de terceros.",
      "privacy.s6Title": "10. Contacto sobre Privacidad",
      "privacy.s6Text": "Escríbenos a <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a> o visita nuestra <a href=\"support.html\" style=\"color: var(--accent-light); text-decoration: underline;\">página de soporte</a>.",
      "support.badge": "Asistencia y Comunidad",
      "support.title": "Soporte y Preguntas Frecuentes",
      "support.subtitle": "¿Necesitas ayuda o tienes alguna sugerencia? Aquí tienes respuestas rápidas y contacto directo.",
      "support.q1Title": "1. ¿Cómo conecto mi streamer o Naim Mu-so?",
      "support.q1Text": "Asegúrate de que tu Mac, iPhone, iPad, PC Windows o móvil Android esté en la <strong>misma red Wi-Fi o Ethernet</strong> que el streamer. MuStreamer descubre automáticamente los equipos vía SSDP/UPnP multi-tarjeta y muestra si usan Ethernet o Wi-Fi.",
      "support.q2Title": "2. ¿Cómo funcionan los 3 modos: FLAC Puro, Cloud Directo y WAV Local?",
      "support.q2Text": "En el panel <em>Diagnóstico y Motor de Audio</em> (Apple, Windows y Android) eliges entre <strong>3 modos audiófilos</strong>:<br>&bull; <strong>WAV Local (PCM + DSP 64-Bit)</strong>: Decodifica en RAM, aplica EQ 64-bit, Crossfeed y Fase, y envía WAV sin comprimir con Seek Instantáneo HTTP Range.<br>&bull; <strong>FLAC Puro (Pass-Through)</strong>: Puente HTTP local bit a bit preservando el flujo FLAC 24-bit/192 kHz.<br>&bull; <strong>Cloud Directo (Cero-Proxy)</strong>: Envía la URL CDN directa a streamers compatibles.",
      "support.q3Title": "3. ¿El modo Bit-Perfect está garantizado?",
      "support.q3Text": "Sí, sin remuestreos innecesarios hasta 24-bit / 192 kHz.",
      "support.q4Title": "4. ¿Qué suscripciones necesito?",
      "support.q4Text": "Puedes iniciar sesión con tu suscripción habitual de Qobuz (Studio/Sublime). En cambio, las <strong>50.000+ Radios en Vivo</strong>, los <strong>Podcasts</strong> y la reproducción de <strong>Archivos de Audio Locales</strong> funcionan <strong>gratis y sin necesidad de suscripción</strong>.",
      "support.q5NewTitle": "5. ¿Qué novedades traen Apple v1.1 y Windows / Android v1.2?",
      "support.q5NewText": "Con <strong>MuStreamer v1.1 (macOS / iOS / iPadOS)</strong> y <strong>v1.2 (Windows 10/11 y Android)</strong> obtienes:<br>&bull; <strong>Soporte completo Windows 10/11 y Android</strong>: interfaz Liquid Glass oscura, UPnP/DLNA multi-tarjeta, 3 modos de streaming, vúmetros, FFT, DSP 64-bit y volumen <code>&plusmn;5%</code>.<br>&bull; <strong>Radios en Vivo y Podcasts</strong>: 50.000+ emisoras (incl. FLAC), presets P1–P6, copia <code>.M3U</code> y Podcasts RSS.<br>&bull; <strong>Archivos Locales y Seek Instantáneo</strong>: reproducción directa de <code>FLAC, WAV, AIFF, ALAC, MP3</code> con Seek HTTP Range y telemetría Ethernet/Wi-Fi.",
      "support.q5Title": "6. ¿Cómo puedo enviar una sugerencia o informar de un problema?",
      "support.q5Text": "Desde Ajustes (<strong>Enviar Feedback</strong>) o por email a <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a>.",
      "support.bannerTitle": "¿Más preguntas?",
      "support.bannerText": "Respondemos rápidamente a cada amante de la alta fidelidad.",
      "support.bannerBtn": "Contáctanos por Email",
      "community.badge": "Comunidad Audiófila • Foro y Reseñas",
      "community.title": "Reseñas, Sugerencias y Foro",
      "community.subtitle": "Un espacio dedicado a quienes usan MuStreamer cada día: deja una reseña sobre tu equipo Hi-Fi, propone nuevas funciones o abre un debate. Cada mensaje llega directamente al desarrollador; las reseñas se publican aquí solo después de ser verificadas.",
      "community.appStoreBtn": "★ Valorar también en App Store",
      "community.formTitle": "Escribe una Reseña o Sugerencia",
      "community.formSubtitle": "Tu mensaje llega al instante por correo a Gianluca (desarrollador de MuStreamer) para publicarse con respuesta oficial.",
      "community.emailAlertTag": "🔔 Aviso por Email Activo",
      "community.lblName": "Tu Nombre o Apodo *",
      "community.lblEmail": "Tu Email (para avisarte de la respuesta) *",
      "community.lblSetup": "Tu Equipo Hi-Fi / Streamer (opcional)",
      "community.lblCategory": "Tipo de Aporte",
      "community.catReview": "⭐ Reseña de Experiencia",
      "community.catSuggestion": "💡 Sugerencia de Función",
      "community.catQuestion": "🎧 Pregunta Técnica / Setup UPnP",
      "community.catBug": "🐛 Reportar Problema",
      "community.lblRating": "Valoración General",
      "community.lblTitle": "Título de la Reseña o Hilo *",
      "community.lblMessage": "Tu Mensaje *",
      "community.submitBtn": "Publicar y Notificar al Desarrollador",
      "community.formPrivacyNote": "Tu email nunca se muestra públicamente; solo se usa para avisarte cuando Gianluca responda.",
      "community.threadsTitle": "Discusiones y Reseñas de la Comunidad",
      "community.threadsBadge": "Respuestas Oficiales Activas",
      "community.devBadge": "👨‍💻 Gianluca • Creador y Desarrollador de MuStreamer",
      "nav.platforms": "Windows, Android y Linux",
      "hero.winCaption": "Gratis para PC",
      "hero.winStore": "Windows (.zip)",
      "hero.andCaption": "Descarga APK gratis",
      "hero.andStore": "Android (.apk)",
      "hero.linCaption": "Descarga gratis",
      "hero.linStore": "Linux (AppImage)",
      "plat.badge": "Gran Lanzamiento • Ecosistema Completo",
      "plat.title": "Ahora Disponible también en <span class=\"text-gradient\">Windows, Android y Linux</span>",
      "plat.subtitle": "Todo el motor Bit-Perfect 24-bit/192 kHz, los 3 modos audiófilos y la suite de medición llegan a PCs Windows, PCs Linux y móviles o tablets Android, además de Mac, iPhone y iPad.",
      "plat.winTag": "ESCRITORIO WINDOWS • 64-BIT",
      "plat.winTitle": "MuStreamer para Windows Desktop",
      "plat.winDesc": "Controla tu equipo Hi-Fi desde PC Windows con la misma interfaz Liquid Glass oscura, descubrimiento SSDP multi-tarjeta (Ethernet + Wi-Fi) y proxy HTTP lossless local.",
      "plat.winB1": "3 Modos: <strong>FLAC Puro</strong> (Pass-Through), <strong>Cloud Directo</strong> y <strong>WAV Local + DSP 64-bit</strong>",
      "plat.winB2": "Detección automática multi-adaptador LAN/VPN con diagnóstico Ethernet y ping en vivo",
      "plat.winB3": "Vúmetros vintage, Espectro FFT, Rango Dinámico (DR), EQ 10 bandas y Mini-Player",
      "plat.winBtn": "Descargar Windows v1.2.3 (.zip)",
      "plat.winReq": "x64 Nativo • UPnP / DLNA",
      "plat.andTag": "APP ANDROID HI-RES",
      "plat.andTitle": "MuStreamer para Smartphones y Tablets Android",
      "plat.andDesc": "Lleva Qobuz Studio Master, 50.000+ Radios FLAC, Podcasts y archivos locales en tu bolsillo con streaming Bit-Perfect 24-bit/192 kHz hacia Naim Mu-so y cualquier streamer UPnP.",
      "plat.andB1": "Control de volumen de precisión en pasos <strong>&plusmn;5%</strong> y Seek Instantáneo HTTP Range",
      "plat.andB2": "Cola continua gapless, carátulas Hi-Res y 6 Presets rápidos P1–P6",
      "plat.andB3": "Monitor de jitter Wi-Fi en tiempo real y enlace Ethernet/Wi-Fi del streamer",
      "plat.andBtn": "Descargar APK Android v1.2.3 (.apk)",
      "plat.andReq": "Móviles y Tablets",
      "plat.linTag": "ESCRITORIO LINUX • X86_64",
      "plat.linTitle": "MuStreamer para PC Linux",
      "plat.linDesc": "La misma app de escritorio en Ubuntu, Debian y Linux Mint: motor de audio GStreamer, DAC USB reconocidos, memorias USB y discos externos para Archivos locales, ventana GTK oscura.",
      "plat.linB1": "AppImage portátil o archivo <strong>.tar.gz</strong>, sin instalación",
      "plat.linB2": "3 Modos: <strong>FLAC Puro</strong>, <strong>Cloud Directo</strong> y <strong>WAV Local + DSP 64-bit</strong> hacia streamers UPnP/DLNA y OpenHome",
      "plat.linB3": "Hi-Fi Display a pantalla completa (<strong>F11</strong>), 10 idiomas y pruebas automáticas en Ubuntu 24.04",
      "plat.linBtn": "Descargar Linux v1.2.3 (.AppImage)",
      "plat.linTar": "o .tar.gz",
      "plat.linReq": "Ubuntu 24.04+ / Debian 13+ • x86_64",
      "modal.contactBtn": "Solicitar Enlace / Soporte",
      "modal.guideBtn": "Guía y FAQ",
      "modal.winTitle": "MuStreamer v1.2 para Windows Desktop",
      "modal.winBody": "La compilación Windows 10/11 (64-bit) v1.2 se descarga como archivo .zip: descomprime toda la carpeta y ejecuta mustreamer.exe (en SmartScreen pulsa Más información -> Ejecutar de todas formas). Incluye UPnP multi-tarjeta, 3 modos Bit-Perfect y herramientas Hi-Fi.",
      "modal.winReqs": "<strong>Requisitos:</strong> Windows 10 / 11 (x64) &bull; Red local Wi-Fi o Ethernet hacia tu streamer UPnP/DLNA",
      "modal.andTitle": "MuStreamer v1.2 para Android",
      "modal.andBody": "La app Android v1.2 está disponible en descarga directa .apk firmada desde esta web: streaming Bit-Perfect 24-bit/192 kHz, pasos ±5%, Seek Instantáneo HTTP Range, 50.000+ Radios FLAC y diagnóstico Wi-Fi.",
      "modal.andReqs": "<strong>Requisitos:</strong> Android 8.0+ (ARM64) &bull; Smartphone o Tablet en red Wi-Fi local"
    },
    "pt": {
      "meta.muroom.title": "MuRoom — Como soa a sua sala? | MuStreamer",
      "meta.muroom.desc": "O MuRoom é o espaço do MuStreamer dedicado à acústica da sua casa. Recrie a sala, posicione o sistema e compare várias disposições em 3D.",
      "mr.new": "Novidade",
      "mr.question": "Como soa a sua sala<em>?</em>",
      "mr.lead": "Indique as dimensões da sala. O MuRoom sugere onde colocar as colunas e onde se sentar para ouvir melhor.",
      "mr.discover": "Descubra o MuRoom",
      "mr.intro": "Antes de mover o sofá, experimente aqui.",
      "mr.summary": "O MuRoom é o espaço do MuStreamer dedicado à acústica da sua casa. Recrie a sala, posicione o sistema e compare várias disposições em 3D.",
      "mr.tour": "Como funciona",
      "mr.draw": "Desenhe a sua sala.",
      "mr.drawText": "Indique a largura, a profundidade e a altura. Adicione portas, janelas, tapetes e móveis. Coloque as colunas na planta e marque o seu ponto de escuta.",
      "mr.plan": "Planta 2D",
      "mr.view": "Sala 3D",
      "mr.compare": "O que mudaria?",
      "mr.compareText": "Se o sofá estiver encostado à parede, os graves podem ficar demasiado fortes. Peça ao MuRoom sugestões para ver para onde o pode mover e porquê. Experimente no modelo e depois ouça uma música que conheça bem.",
      "mr.demo": "Experimente na planta",
      "mr.move": "Desloque-se no sofá e observe as distâncias às colunas. No centro são iguais. Esta demonstração ilustra a geometria de uma sala de exemplo.",
      "mr.seat": "Ponto de escuta",
      "mr.left": "Coluna esquerda",
      "mr.right": "Coluna direita",
      "mr.center": "Voltar ao centro",
      "mr.more": "Para além da planta",
      "mr.build": "Posso manter alguns móveis no lugar?",
      "mr.buildText": "Sim. Pode começar com uma sala vazia ou com a disposição atual, manter os móveis no lugar e escolher música, televisão ou ambas.",
      "mr.gear": "Como adiciono o meu sistema?",
      "mr.gearText": "Na secção do sistema, adicione as fontes, o amplificador e as colunas. O MuRoom compara as características do amplificador e das colunas para ajudar a avaliar a compatibilidade.",
      "mr.ai": "O que posso perguntar ao MuAI?",
      "mr.aiText": "Por exemplo, «Como reduzo os graves sem mover o sofá?». Depois de configurar o MuAI, pode discutir as propostas para a sala e definir um orçamento para compras.",
      "mr.listen": "Como posso testar de ouvido?",
      "mr.listenText": "Use a escuta guiada com as suas músicas. Verifique se a voz está centrada, se distingue as notas graves, qual é a profundidade do palco sonoro e se os agudos causam fadiga. As respostas ajudam o MuRoom a sugerir ajustes.",
      "mr.mic": "Preciso de um microfone?",
      "mr.micText": "As estimativas baseiam-se no modelo. Para as comparar com uma medição real, escolha a medição com microfone. Ao iniciar o teste, o Mac reproduz um varrimento de 20 Hz a 20 kHz durante cinco segundos. Depois pode consultar a resposta em frequência e o tempo de reverberação.",
      "mr.start": "Abra o MuRoom no Mac.",
      "mr.startText": "No MuStreamer para Mac Direct, escolha MuRoom na barra lateral. Se estiver oculto, pode voltar a ativá-lo nas definições.",
      "mr.download": "Descarregar para Mac",
      "signal.badge": "CAMINHO DE SINAL BIT-PERFECT",
      "signal.title": "Três caminhos bit-perfect até ao teu streamer",
      "signal.subtitle": "Escolhe como o áudio viaja da fonte através do teu dispositivo até ao streamer: as amostras chegam ao DAC até 24 bits / 192 kHz sem reamostragem.",
      "signal.switchAria": "Modo de envio para o streamer",
      "signal.diagramAria": "Esquema animado do caminho do sinal da fonte ao streamer",
      "signal.modeWav": "WAV Local",
      "signal.modeFlac": "FLAC Puro",
      "signal.modeCloud": "Cloud Direto",
      "signal.svgSource": "Qobuz, rádio, ficheiros",
      "signal.svgSourceMeta": "até 24 bits / 192 kHz",
      "signal.svgDevice": "O teu dispositivo",
      "signal.svgStreamer": "O teu streamer",
      "signal.svgStreamerMeta": "DAC e colunas",
      "signal.svgDevWav": "descodifica + DSP 64 bits",
      "signal.svgDevFlac": "ponte HTTP byte a byte",
      "signal.svgDevCloud": "envia apenas o endereço",
      "signal.svgWireWav": "WAV LPCM 24/192",
      "signal.svgWireFlac": "FLAC original 1:1",
      "signal.svgWireCloudArc": "HTTPS do serviço",
      "signal.svgWireCloudCtrl": "apenas o endereço",
      "signal.bestWav": "IDEAL PARA STREAMERS ANTIGOS E DSP 64 BITS",
      "signal.bestFlac": "BIT-PERFECT PREDEFINIDO • REDE LEVE",
      "signal.bestCloud": "IDEAL PARA STREAMERS MODERNOS E BATERIA",
      "signal.descWav": "<strong>WAV Local:</strong> o dispositivo descodifica FLAC em WAV LPCM bit-perfect (com DSP 64 bits, EQ e crossfeed opcionais) e envia-o pronto ao streamer. Útil para streamers antigos ou lentos como o Naim Mu-so 1.ª ger.",
      "signal.descFlac": "<strong>FLAC Puro:</strong> o ficheiro FLAC original passa intacto byte a byte através de uma ponte HTTP transparente (sem descodificação nem buffer RAM), enquanto o DAC do streamer faz a descodificação.",
      "signal.descCloud": "<strong>Cloud Direto:</strong> o dispositivo envia apenas o endereço e o streamer transfere diretamente da Qobuz por HTTPS (com fallback automático para a ponte FLAC em modelos só HTTP). O telemóvel pode ser desligado.",
      "community.emptyTitle": "As primeiras avaliações virão de vocês",
      "community.emptyText": "Aqui são publicadas <strong>apenas avaliações reais</strong> de pessoas que usam o MuStreamer, enviadas através do formulário acima e aprovadas pelo programador. Nenhuma avaliação é inventada ou alterada. Usa o MuStreamer? Conte-nos a sua experiência!",
      "community.emptyCta": "Escrever a sua avaliação",
      "notice.short": "TIDAL suspenso",
      "notice.hide": "Ocultar aviso",
      "notice.tidal": "<strong>O suporte TIDAL está temporariamente suspenso.</strong> Estamos a trabalhar numa integração oficial com o TIDAL. O Qobuz, as Rádios ao Vivo, os Podcasts e os Ficheiros Locais funcionam normalmente.",
      "notice.close": "Fechar aviso",
      "meta.index.title": "MuStreamer 1.2 - Streaming Audiófilo Bit-Perfect para Mac, iPhone, Windows e Android",
      "meta.index.desc": "O MuStreamer chegou também ao Windows 10/11 e Android, além de Mac, iPhone e iPad: streaming Bit-Perfect 24-bit/192 kHz, 3 modos (FLAC Puro, Cloud Direto, WAV Local), Qobuz, 50.000+ Rádios FLAC e ferramentas Hi-Fi.",
      "meta.privacy.title": "Política de Privacidade — MuStreamer",
      "meta.privacy.desc": "Política de privacidade do MuStreamer: respeito total pelos seus dados e credenciais protegidas localmente.",
      "meta.support.title": "Suporte & FAQ — MuStreamer",
      "meta.support.desc": "Centro de ajuda do MuStreamer: perguntas frequentes, ligação UPnP e contactos.",
      "meta.community.title": "Avaliações e Fórum de Sugestões — MuStreamer",
      "meta.community.desc": "Fórum oficial de Avaliações e Sugestões do MuStreamer: deixe a sua avaliação com estrelas, sugira funções Hi-Fi e leia as respostas diretas do programador.",
      "nav.features": "Funcionalidades",
      "nav.tools": "Ferramentas Hi-Fi",
      "nav.story": "A Nossa História",
      "nav.specs": "Especificações",
      "nav.support": "Suporte",
      "nav.community": "Avaliações & Fórum",
      "nav.privacy": "Privacidade",
      "nav.cta": "Descarregar App",
      "nav.backToApp": "Voltar à App",
      "nav.menu": "Menu",
      "hero.otherPlatforms": "Outras plataformas",
      "hero.title": "Nova vida para o seu sistema Hi&#8209;Fi.<br><span class=\"text-gradient\">Zero compromissos sonoros.</span>",
      "hero.lead": "Ouça <strong>Qobuz</strong> e os seus ficheiros até <strong>24 bits/192 kHz</strong> no seu leitor UPnP. Encontre também rádio em direto, podcasts e a música do seu NAS.",
      "hero.macPrevious": "Versão anterior",
      "hero.macRecommended": "DMG recomendado",
      "hero.macCaption": "Mac Direct · 1.2.4 (15)",
      "hero.macStore": "Descarregar (.dmg)",
      "hero.iosCaption": "Descarregar na",
      "hero.discoverBtn": "Explorar Funções",
      "hero.subtitle": "Disponível para <strong>macOS 14+</strong>, <strong>iOS e iPadOS 17+</strong>, <strong>Windows 10/11 (64-bit)</strong>, <strong>Android 8.0+</strong> e <strong>Linux x86_64</strong> &bull; UPnP / DLNA Bit-Perfect.",
      "hero.macTip": "<strong>Mac</strong> · Abra o <code>.dmg</code> e arraste o MuStreamer Direct para Aplicações. Procure atualizações no menu da aplicação. &bull; <strong>Windows</strong> extraia o <code>.zip</code> e abra <code>mustreamer.exe</code> (SmartScreen: <em>Mais informações &rarr; Executar mesmo assim</em>) &bull; <strong>Android</strong> abra o <code>.apk</code> e permita a instalação &bull; <strong>Linux</strong> torne o <code>.AppImage</code> executável e abra-o, ou extraia o <code>.tar.gz</code> e execute <code>./mustreamer</code>.",
      "hero.comingSoon": "Já disponível no <strong>Mac, iPhone, iPad, Windows e Android</strong>!",
      "features.title": "Criado por e para Audiófilos",
      "features.subtitle": "Todas as fontes e tecnologias para superar os limites dos protocolos antigos e desfrutar de cada nuance sonora.",
      "features.c7Title": "Rádio ao Vivo do Mundo (50.000+)",
      "features.c7Desc": "Estações de 224 países e streams audiófilos FLAC lossless com títulos em direto. Guarde Favoritas, defina 6 Presets rápidos P1–P6, adicione URLs personalizados e exporte/importe cópias .M3U.",
      "features.c8Title": "Podcasts &amp; Episódios do Dia",
      "features.c8Desc": "Tops de Itália e do Mundo, pesquisa instantânea e streaming integral de episódios no iPhone, Mac, AirPlay e streamers UPnP com saltos rápidos de -15s / +30s e programas favoritos.",
      "features.c9Title": "Ficheiros Locais Hi-Res &amp; Motor Estúdio",
      "features.c9Desc": "Explore pens USB, discos externos e pastas no Mac, iPhone e iPad e reproduza FLAC, WAV, AIFF, ALAC e MP3 diretamente, sem os copiar, também no seu streamer de rede. O novo painel estúdio ajusta num toque WAV Bit-Perfect, FLAC Nativo, frequência máx. (44.1–192 kHz) e Pré-buffering RAM.",
      "features.c1Title": "100% Bit-Perfect & Hi-Res",
      "features.c1Desc": "Sem reamostragem nem compressão: até 192 kHz / 24 bits fiéis ao master original.",
      "features.c2Title": "Descodificação Local Inteligente",
      "features.c2Desc": "Em streamers com CPU antigo (como o Naim Mu-so 1ª ger.), o Mac ou iPhone descodifica e envia um fluxo estável sem quebras.",
      "features.c3Title": "Qobuz Integrados",
      "features.c3Desc": "Acesso direto a catálogos imensos, Studio Masters e favoritos sem sair da aplicação.",
      "features.c4Title": "Protocolo UPnP / DLNA Estendido",
      "features.c4Desc": "Deteção instantânea de leitores de rede e DACs Wi-Fi com buffer anti-jitter.",
      "features.c5Title": "Equalizador & Correção de áudio",
      "features.c5Desc": "Equalizador paramétrico de 10 bandas para adaptar o som à acústica da sua sala.",
      "features.c6Title": "Interface Hi-Fi Dark",
      "features.c6Desc": "Estética em laranja Hi-Fi e preto titânio com capas em alta resolução.",
      "tools.badge": "Laboratório de Medição",
      "tools.title": "Suite de Ferramentas de Precisão",
      "tools.subtitle": "Instrumentos reais de análise e calibração acústica integrados.",
      "tools.c1Title": "VU Meter Analógico",
      "tools.c1Desc": "Monitorize em tempo real os níveis RMS e picos dinâmicos estéreo.",
      "tools.c2Title": "Analisador de Espetro (RTA)",
      "tools.c2Desc": "Visualize frequências de 20 Hz a mais de 20 kHz para detetar ressonâncias da sala.",
      "tools.c3Title": "Medidor SPL no Ponto de Audição",
      "tools.c3Desc": "Meça a pressão sonora em dB(A) e dB(C) através do microfone do Mac ou iPhone.",
      "tools.c4Title": "Gerador de Ruído Rosa & Tons",
      "tools.c4Desc": "Emita ruído rosa, branco ou tons sinusoidais (20 Hz – 20 kHz) para calibrar colunas.",
      "story.badge": "Nos bastidores",
      "story.title": "Porque nasceu o MuStreamer",
      "story.p1": "Como utilizador de um sistema Tudo-em-Um veterano (o mítico <strong>Naim Mu-so</strong> de primeira geração), sempre apreciei a sua qualidade sonora, mas surgiram três limitações:",
      "story.li1": "<strong>Ausência de integração nativa com Qobuz</strong>",
      "story.li2": "<strong>Estabilidade Wi-Fi irregular</strong> sem cabo Ethernet",
      "story.li3": "<strong>Processador interno limitado</strong> para ficheiros Hi-Res mais exigentes",
      "story.p2": "A alternativa UPnP sofria com aplicações lentas, instáveis e desatualizadas.",
      "story.p3": "Por isso nasceu o <strong>MuStreamer</strong>: rápido, moderno e equipado com <em>VU Meter analógico</em>, <em>RTA</em>, <em>sonómetro SPL</em> e <em>gerador de sinais</em>, unindo Qobuz.",
      "story.p4": "Permite delegar a descodificação ao Mac/iPhone ou ao DAC interno — sempre com transmissão <strong>Bit-Perfect</strong>.",
      "story.p5": "Espero que dê nova vida aos vossos sistemas. Qualquer sugestão nas Definições será muito bem-vinda! 😊",
      "story.role": "Criador e Programador do MuStreamer",
      "specs.badge": "Ficha Técnica",
      "specs.title": "Compatibilidade & Especificações",
      "specs.subtitle": "Detalhes técnicos do ecossistema MuStreamer.",
      "specs.thParam": "Parâmetro",
      "specs.thSpec": "Especificação Suportada",
      "specs.r1Label": "Resolução Máxima",
      "specs.r1Val": "<strong>24-bit / 192 kHz</strong> (Hi-Res Studio Master Bit-Perfect)",
      "specs.r2Label": "Formatos de Áudio",
      "specs.r3Label": "Serviços &amp; Fontes",
      "specs.r3Val": "<strong>Qobuz</strong> (Hi-Res FLAC) &bull; <strong>50.000+ Rádios ao Vivo</strong> (incl. FLAC) &bull; <strong>Podcasts RSS</strong> &bull; <strong>Ficheiros Locais</strong>",
      "specs.r4Label": "Protocolo de Saída",
      "specs.r4Val": "UPnP AV / DLNA MediaRenderer 1.0/2.0, AirPlay e DAC USB/Local (WAV Bit-Perfect / FLAC Nativo)",
      "specs.r5Label": "Plataformas",
      "specs.r5Soon": "🪟 <strong>Windows 10/11 (64-bit)</strong> &bull; 🤖 <strong>Android 8.0+</strong> — Já disponíveis (v1.2)!",
      "specs.r6Label": "Idiomas &amp; Versão",
      "specs.r6Val": "<strong>10 idiomas</strong> (IT, EN, FR, DE, ES, PT, NL, JA, ZH) &bull; <strong>iPhone / iPad v1.2.1</strong> &bull; <strong>Mac v1.2.4</strong> &bull; <strong>Windows, Android e Linux v1.2.3</strong>",
      "footer.home": "Início",
      "footer.privacy": "Política de Privacidade",
      "footer.support": "Suporte & Contactos",
      "footer.copy": "&copy; 2026 MuStreamer. Todos os direitos reservados.",
      "footer.disclaimer": "<em>Nota Legal & Marcas:</em> Naim, Mu-so e Qobuz são marcas registadas dos respetivos proprietários, citadas apenas para fins descritivos e de compatibilidade.",
      "privacy.badge": "Documento Oficial",
      "privacy.title": "Política de Privacidade",
      "privacy.updated": "Última atualização: 24 de dezembro de 2026",
      "privacy.s1Title": "1. A nossa filosofia de Privacidade",
      "privacy.s1Text": "<strong>O MuStreamer NÃO recolhe, NÃO guarda em servidores remotos e NÃO vende quaisquer dados pessoais ou estatísticas de audição a terceiros</strong>.",
      "privacy.s2Title": "2. Credenciais (Qobuz)",
      "privacy.s2Intro": "Ao iniciar sessão na app:",
      "privacy.s2Li1": "Tokens trocados <strong>diretamente por ligação cifrada (HTTPS / TLS 1.3)</strong> com os servidores oficiais.",
      "privacy.s2Li2": "Credenciais armazenadas <strong>apenas no seu dispositivo</strong> através do cofre seguro do sistema (Porta-chaves Apple, Credential Manager no Windows e Android Keystore AES-GCM).",
      "privacy.s2Li3": "Nenhum dado passa por servidores intermédios.",
      "privacy.s3Title": "3. Streaming Local (UPnP / DLNA)",
      "privacy.s3Text": "A descoberta de dispositivos ocorre <strong>inteiramente na sua rede local (LAN)</strong>.",
      "privacy.s4Title": "4. Microfone & Medidor SPL",
      "privacy.s4Text": "<strong>Nenhum áudio é gravado ou enviado</strong>: o cálculo é instantâneo em memória.",
      "privacy.s4bTitle": "5. Rádio ao Vivo, Podcasts e Ficheiros de Áudio Locais",
      "privacy.s4bText": "As estações de Rádio favoritas, Presets P1–P6, URLs personalizados e Podcasts guardados ficam armazenados exclusivamente no seu dispositivo. Os fluxos de áudio ligam-se diretamente do seu dispositivo à estação ou feed RSS escolhido, sem servidores intermediários. Ao abrir <strong>Ficheiros de Áudio Locais</strong> (FLAC, WAV, AIFF, ALAC, MP3), o MuStreamer lê as faixas apenas através das permissões seguras da Sandbox Apple / app Ficheiros: nenhum ficheiro local é carregado ou partilhado externamente.",
      "privacy.new6Title": "6. Câmara e digitalização de CD e vinis (iPhone, iPad e Mac)",
      "privacy.new6Text": "A câmara liga-se apenas quando digitaliza um disco, para ler o código de barras ou o texto da capa. O reconhecimento é feito no seu dispositivo: <strong>as imagens não são guardadas nem enviadas</strong>. Para encontrar o álbum, o MuStreamer envia ao Qobuz apenas o código de barras ou as palavras lidas. Se o Qobuz não conhecer o código, o MuStreamer consulta o MusicBrainz, uma base de dados musical pública.",
      "privacy.new7Title": "7. Diário de audição, MuWrapped e Passaporte musical (iPhone, iPad e Mac)",
      "privacy.new7Text": "As classificações, notas e datas do Diário ficam <strong>apenas no seu dispositivo</strong> e pode apagá-las quando quiser. As estatísticas do MuWrapped e do Passaporte musical, desligadas até as ativar, também ficam no dispositivo. As classificações e notas só chegam ao MuAI se ativar a opção dedicada: nesse caso são enviadas ao serviço de IA que escolheu, sem datas nem o nome do streamer. Quando procura no Passaporte o país de um artista, o MuStreamer envia ao MusicBrainz apenas o nome dele.",
      "privacy.new8Title": "8. Fotografias, letras, podcasts e rádio: a quem a app se liga",
      "privacy.new8Text": "Para mostrar fotografias de artistas, letras, podcasts e rádios, a app procura informações públicas em serviços externos: Deezer (fotografias de artistas), LRCLIB (letras), iTunes da Apple (podcasts e capas), Radio Browser (diretório de rádios), Wikipédia e MusicBrainz (informações sobre artistas). Recebem apenas o necessário para a pesquisa, como o título e o artista, e o seu endereço IP, como em qualquer ligação à internet. <strong>O MuStreamer não lhes envia o seu nome, a sua conta nem o seu histórico de audição.</strong>",
      "privacy.s5Title": "9. Sem Rastreamento nem Cookies de Terceiros",
      "privacy.s5Text": "Sem rastreadores publicitários ou analytics de terceiros.",
      "privacy.s6Title": "10. Contacto de Privacidade",
      "privacy.s6Text": "Escreva para <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a> ou veja a <a href=\"support.html\" style=\"color: var(--accent-light); text-decoration: underline;\">página de suporte</a>.",
      "support.badge": "Assistência & Comunidade",
      "support.title": "Suporte & Perguntas Frequentes",
      "support.subtitle": "Precisa de ajuda na configuração? Encontre aqui as respostas principais.",
      "support.q1Title": "1. Como ligo o meu streamer ou Naim Mu-so?",
      "support.q1Text": "Certifique-se de que o Mac, iPhone, iPad, PC Windows ou Android está na <strong>mesma rede Wi-Fi ou Ethernet</strong> do streamer. O MuStreamer deteta automaticamente via SSDP/UPnP multi-placa e mostra o tipo de ligação (Ethernet/Wi-Fi).",
      "support.q2Title": "2. Como funcionam os 3 modos: FLAC Puro, Cloud Direto e WAV Local?",
      "support.q2Text": "No painel <em>Diagnóstico e Motor de Áudio</em> (Apple, Windows e Android) escolhe entre <strong>3 modos audiófilos</strong>:<br>&bull; <strong>WAV Local (PCM + DSP 64-Bit)</strong>: Descodifica em RAM, aplica EQ 64-bit, Crossfeed e Fase, enviando WAV sem compressão com Seek HTTP Range.<br>&bull; <strong>FLAC Puro (Pass-Through)</strong>: Ponte HTTP local bit-a-bit até 24-bit/192 kHz.<br>&bull; <strong>Cloud Direto (Zero-Proxy)</strong>: Envia o URL CDN diretamente ao streamer.",
      "support.q3Title": "3. O modo Bit-Perfect é sempre garantido?",
      "support.q3Text": "Sim, sem reamostragens indesejadas até 24-bit / 192 kHz.",
      "support.q4Title": "4. Que subscrições são necessárias?",
      "support.q4Text": "Pode iniciar sessão com a sua subscrição habitual do Qobuz (Studio/Sublime). Já as <strong>50.000+ Rádios ao Vivo</strong>, os <strong>Podcasts</strong> e a reprodução de <strong>Ficheiros de Áudio Locais</strong> funcionam <strong>gratuitamente e sem qualquer subscrição</strong>.",
      "support.q5NewTitle": "5. Quais são as novidades da versão Apple v1.1 e Windows / Android v1.2?",
      "support.q5NewText": "Com o <strong>MuStreamer v1.1 (macOS / iOS / iPadOS)</strong> e <strong>v1.2 (Windows 10/11 e Android)</strong>:<br>&bull; <strong>Suporte total Windows 10/11 e Android</strong>: interface Liquid Glass escura, UPnP/DLNA multi-placa, 3 modos, VU Meters, FFT, DSP 64-bit e volume <code>&plusmn;5%</code>.<br>&bull; <strong>Rádio ao Vivo &amp; Podcasts</strong>: 50.000+ estações (incl. FLAC), 6 presets P1–P6, backup <code>.M3U</code> e Podcasts RSS.<br>&bull; <strong>Ficheiros Locais &amp; Seek Instantâneo</strong>: reprodução direta de <code>FLAC, WAV, AIFF, ALAC, MP3</code> com Seek HTTP Range e diagnóstico Ethernet/Wi-Fi.",
      "support.q5Title": "6. Como posso enviar uma sugestão ou reportar um problema?",
      "support.q5Text": "Através da opção <strong>Enviar Feedback</strong> nas Definições ou por email: <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a>.",
      "support.bannerTitle": "Ainda tem dúvidas?",
      "support.bannerText": "Respondemos rapidamente a todos os entusiastas de alta-fidelidade.",
      "support.bannerBtn": "Contactar por Email",
      "community.badge": "Comunidade Audiófila • Fórum & Avaliações",
      "community.title": "Avaliações, Sugestões & Fórum",
      "community.subtitle": "Um espaço dedicado a quem usa o MuStreamer todos os dias: deixe uma avaliação sobre o seu sistema Hi-Fi, sugira novas funções ou inicie uma discussão. Cada mensagem chega diretamente ao programador; as avaliações só são publicadas aqui depois de verificadas.",
      "community.appStoreBtn": "★ Avaliar também na App Store",
      "community.formTitle": "Escrever Avaliação ou Sugestão",
      "community.formSubtitle": "A sua mensagem é enviada em tempo real por email para o Gianluca (programador do MuStreamer) para publicação com resposta oficial.",
      "community.emailAlertTag": "🔔 Notificação por Email Ativa",
      "community.lblName": "O seu Nome ou Nickname *",
      "community.lblEmail": "O seu Email (para receber aviso de resposta) *",
      "community.lblSetup": "O seu Sistema Hi-Fi / Streamer (opcional)",
      "community.lblCategory": "Tipo de Contributo",
      "community.catReview": "⭐ Avaliação da Experiência",
      "community.catSuggestion": "💡 Sugestão de Nova Função",
      "community.catQuestion": "🎧 Questão Técnica / Setup UPnP",
      "community.catBug": "🐛 Reportar Problema",
      "community.lblRating": "Avaliação Global",
      "community.lblTitle": "Título da Avaliação ou Tópico *",
      "community.lblMessage": "A sua Mensagem *",
      "community.submitBtn": "Publicar & Notificar o Programador",
      "community.formPrivacyNote": "O seu email nunca é mostrado publicamente; serve apenas para o avisar quando o Gianluca responder.",
      "community.threadsTitle": "Discussões & Avaliações da Comunidade",
      "community.threadsBadge": "Respostas Oficiais Ativas",
      "community.devBadge": "👨‍💻 Gianluca • Criador & Programador do MuStreamer",
      "nav.platforms": "Windows, Android &amp; Linux",
      "hero.winCaption": "Grátis para PC",
      "hero.winStore": "Windows (.zip)",
      "hero.andCaption": "Transferir APK grátis",
      "hero.andStore": "Android (.apk)",
      "hero.linCaption": "Transferir grátis",
      "hero.linStore": "Linux (AppImage)",
      "plat.badge": "Grande Lançamento • Ecossistema Completo",
      "plat.title": "Agora também disponível para <span class=\"text-gradient\">Windows, Android &amp; Linux</span>",
      "plat.subtitle": "Levamos todo o motor Bit-Perfect 24-bit/192 kHz, os 3 modos audiófilos e o laboratório acústico para PCs Windows, PCs Linux e smartphones/tablets Android, além de Mac, iPhone e iPad.",
      "plat.winTag": "WINDOWS DESKTOP • 64-BIT",
      "plat.winTitle": "MuStreamer para Windows Desktop",
      "plat.winDesc": "Controle o seu sistema Hi-Fi diretamente a partir do PC Windows com a mesma interface Liquid Glass escura, descoberta SSDP multi-placa (Ethernet + Wi-Fi) e proxy lossless local.",
      "plat.winB1": "3 Modos: <strong>FLAC Puro</strong> (Pass-Through), <strong>Cloud Direto</strong> e <strong>WAV Local + DSP 64-bit</strong>",
      "plat.winB2": "Deteção automática multi-adaptador LAN/VPN com diagnóstico Ethernet e ping ao vivo",
      "plat.winB3": "VU Meters vintage, Espetro FFT, Dynamic Range (DR), EQ 10 bandas e Mini-Player",
      "plat.winBtn": "Transferir Windows v1.2.3 (.zip)",
      "plat.winReq": "x64 Nativo • UPnP / DLNA",
      "plat.andTag": "APP ANDROID HI-RES",
      "plat.andTitle": "MuStreamer para Smartphones e Tablets Android",
      "plat.andDesc": "Tenha Qobuz Studio Master, 50.000+ Rádios FLAC, Podcasts e ficheiros locais sempre consigo com streaming Bit-Perfect 24-bit/192 kHz para Naim Mu-so e qualquer streamer UPnP.",
      "plat.andB1": "Controlo preciso de volume em passos <strong>&plusmn;5%</strong> e Seek Instantâneo HTTP Range",
      "plat.andB2": "Fila contínua gapless, capas Hi-Res e 6 Memórias de Rádio P1–P6",
      "plat.andB3": "Monitorização de jitter Wi-Fi em tempo real e ligação Ethernet/Wi-Fi do streamer",
      "plat.andBtn": "Transferir APK Android v1.2.3 (.apk)",
      "plat.andReq": "Smartphones e Tablets",
      "plat.linTag": "DESKTOP LINUX • X86_64",
      "plat.linTitle": "MuStreamer para PC Linux",
      "plat.linDesc": "A mesma app de desktop em Ubuntu, Debian e Linux Mint: motor de áudio GStreamer, DAC USB reconhecidos, pens USB e discos externos para Ficheiros locais, janela GTK escura.",
      "plat.linB1": "AppImage portátil ou arquivo <strong>.tar.gz</strong>, sem instalação",
      "plat.linB2": "3 Modos: <strong>FLAC Puro</strong>, <strong>Cloud Direto</strong> e <strong>WAV Local + DSP 64-bit</strong> para streamers UPnP/DLNA e OpenHome",
      "plat.linB3": "Hi-Fi Display em ecrã inteiro (<strong>F11</strong>), 10 idiomas e testes automáticos no Ubuntu 24.04",
      "plat.linBtn": "Transferir Linux v1.2.3 (.AppImage)",
      "plat.linTar": "ou .tar.gz",
      "plat.linReq": "Ubuntu 24.04+ / Debian 13+ • x86_64",
      "modal.contactBtn": "Pedir Link / Suporte",
      "modal.guideBtn": "Guia e FAQ",
      "modal.winTitle": "MuStreamer v1.2 para Windows Desktop",
      "modal.winBody": "A versão Windows 10/11 (64-bit) v1.2 é transferida diretamente em formato .zip: extraia toda a pasta e execute mustreamer.exe (no SmartScreen: Mais informações -> Executar mesmo assim). Inclui UPnP multi-placa, 3 modos Bit-Perfect e ferramentas de estúdio.",
      "modal.winReqs": "<strong>Requisitos:</strong> Windows 10 / 11 (x64) &bull; Rede local Wi-Fi ou Ethernet para o streamer UPnP/DLNA",
      "modal.andTitle": "MuStreamer v1.2 para Android",
      "modal.andBody": "A app Android v1.2 está disponível por transferência direta .apk assinada neste site: Bit-Perfect 24-bit/192 kHz para Naim Mu-so e UPnP/DLNA, volume ±5%, Seek Instantâneo, 50.000+ Rádios FLAC e diagnóstico Wi-Fi.",
      "modal.andReqs": "<strong>Requisitos:</strong> Android 8.0+ (ARM64) &bull; Smartphone ou Tablet na rede Wi-Fi local"
    },
    "nl": {
      "meta.muroom.title": "MuRoom — Hoe klinkt je kamer? | MuStreamer",
      "meta.muroom.desc": "MuRoom is het onderdeel van MuStreamer voor kamerakoestiek. Maak je kamer na, plaats je installatie en vergelijk verschillende indelingen in 3D.",
      "mr.new": "Nieuw",
      "mr.question": "Hoe klinkt je kamer<em>?</em>",
      "mr.lead": "Vul de afmetingen van je kamer in. MuRoom laat zien waar je de luidsprekers kunt neerzetten en waar je het beste kunt zitten.",
      "mr.discover": "Ontdek MuRoom",
      "mr.intro": "Probeer het hier voordat je de bank verschuift.",
      "mr.summary": "MuRoom is het onderdeel van MuStreamer voor kamerakoestiek. Maak je kamer na, plaats je installatie en vergelijk verschillende indelingen in 3D.",
      "mr.tour": "Zo werkt het",
      "mr.draw": "Teken je woonkamer.",
      "mr.drawText": "Voer de breedte, diepte en hoogte in. Voeg deuren, ramen, vloerkleden en meubels toe. Zet de luidsprekers op de plattegrond en geef je luisterplek aan.",
      "mr.plan": "2D-plattegrond",
      "mr.view": "3D-kamer",
      "mr.compare": "Wat zou je veranderen?",
      "mr.compareText": "Als de bank tegen de muur staat, kan de bas te sterk klinken. Laat MuRoom je tonen waar je de bank beter kunt zetten en waarom. Probeer het advies uit in het model en luister daarna naar een vertrouwd nummer.",
      "mr.demo": "Probeer de plattegrond",
      "mr.move": "Schuif op de bank en bekijk de afstanden tot beide luidsprekers. In het midden zijn ze gelijk. Deze demo toont de afmetingen van een voorbeeldkamer.",
      "mr.seat": "Luisterplek",
      "mr.left": "Linkerluidspreker",
      "mr.right": "Rechterluidspreker",
      "mr.center": "Terug naar het midden",
      "mr.more": "Meer dan een plattegrond",
      "mr.build": "Kan ik sommige meubels laten staan?",
      "mr.buildText": "Ja. Begin met een lege kamer of de huidige indeling, laat meubels op hun plaats staan en kies muziek, tv of beide.",
      "mr.gear": "Hoe voeg ik mijn installatie toe?",
      "mr.gearText": "Voeg je bronnen, versterker en luidsprekers toe bij je installatie. MuRoom vergelijkt de specificaties van de versterker en de luidsprekers om te bepalen of ze goed bij elkaar passen.",
      "mr.ai": "Wat kan ik MuAI vragen?",
      "mr.aiText": "Bijvoorbeeld “Hoe verminder ik de bas zonder de bank te verschuiven?” Na het instellen van MuAI kun je de voorstellen voor je kamer bespreken en een aankoopbudget bepalen.",
      "mr.listen": "Hoe kan ik de opstelling op het gehoor testen?",
      "mr.listenText": "Start de begeleide luistertest met je eigen muziek. Luister of de stem in het midden staat, of je de lage tonen kunt onderscheiden, hoe diep het geluidsbeeld is en of de hoge tonen vermoeiend zijn. Je antwoorden helpen MuRoom om aanpassingen voor te stellen.",
      "mr.mic": "Heb ik een microfoon nodig?",
      "mr.micText": "De schattingen zijn gebaseerd op het model. Kies de microfoonmeting om ze te vergelijken met een echte meting. Als je de test start, speelt de Mac vijf seconden lang een toon af die van 20 Hz naar 20 kHz gaat. Daarna kun je de frequentierespons en de nagalmtijd bekijken.",
      "mr.start": "Open MuRoom op je Mac.",
      "mr.startText": "Kies MuRoom in de zijbalk van MuStreamer voor Mac Direct. Als het verborgen is, kun je het weer inschakelen in de instellingen.",
      "mr.download": "Download voor Mac",
      "signal.badge": "BIT-PERFECT SIGNAALPAD",
      "signal.title": "Drie bit-perfect routes naar je streamer",
      "signal.subtitle": "Kies hoe de audio van de bron via je apparaat naar je streamer loopt: tot 24-bit / 192 kHz zonder resampling rechtstreeks naar je DAC.",
      "signal.switchAria": "Verzendmodus naar de streamer",
      "signal.diagramAria": "Geanimeerd signaalpad van bron naar streamer",
      "signal.modeWav": "Lokaal WAV",
      "signal.modeFlac": "Puur FLAC",
      "signal.modeCloud": "Cloud Direct",
      "signal.svgSource": "Qobuz, radio, bestanden",
      "signal.svgSourceMeta": "tot 24-bit / 192 kHz",
      "signal.svgDevice": "Jouw apparaat",
      "signal.svgStreamer": "Jouw streamer",
      "signal.svgStreamerMeta": "DAC & luidsprekers",
      "signal.svgDevWav": "decodeert + 64-bit DSP",
      "signal.svgDevFlac": "byte-voor-byte HTTP-brug",
      "signal.svgDevCloud": "stuurt alleen het adres",
      "signal.svgWireWav": "WAV LPCM 24/192",
      "signal.svgWireFlac": "Originele FLAC 1:1",
      "signal.svgWireCloudArc": "HTTPS van dienst",
      "signal.svgWireCloudCtrl": "alleen het adres",
      "signal.bestWav": "IDEAAL VOOR OUDERE STREAMERS &amp; 64-BIT DSP",
      "signal.bestFlac": "STANDAARD BIT-PERFECT • LICHT NETWERK",
      "signal.bestCloud": "IDEAAL VOOR MODERNE STREAMERS &amp; ACCU",
      "signal.descWav": "<strong>Lokaal WAV:</strong> je apparaat decodeert FLAC naar bit-perfect LPCM WAV (met optionele 64-bit DSP, EQ en crossfeed) en stuurt het speelklaar naar de streamer. Handig voor oudere of tragere streamers zoals de 1e gen. Naim Mu-so.",
      "signal.descFlac": "<strong>Puur FLAC:</strong> het originele FLAC-bestand gaat byte voor byte ongewijzigd door een transparante HTTP-brug (zonder decodering of RAM-buffer), terwijl de DAC van je streamer decodeert.",
      "signal.descCloud": "<strong>Cloud Direct:</strong> je apparaat stuurt alleen het adres en de streamer haalt de muziek rechtstreeks via HTTPS bij Qobuz op (met automatische FLAC-brug-fallback op HTTP-only modellen). Je telefoon kan uit.",
      "community.emptyTitle": "De eerste reviews komen van jullie",
      "community.emptyText": "Hier verschijnen <strong>alleen echte reviews</strong> van mensen die MuStreamer gebruiken, verstuurd via het formulier hierboven en goedgekeurd door de ontwikkelaar. Geen enkele review wordt verzonnen of aangepast. Gebruik je MuStreamer? Vertel ons over je ervaring!",
      "community.emptyCta": "Schrijf je review",
      "notice.short": "TIDAL gepauzeerd",
      "notice.hide": "Melding verbergen",
      "notice.tidal": "<strong>TIDAL-ondersteuning is tijdelijk opgeschort.</strong> We werken aan een officiële TIDAL-integratie. Qobuz, Live Radio, Podcasts en Lokale Bestanden werken gewoon.",
      "notice.close": "Melding sluiten",
      "meta.index.title": "MuStreamer 1.2 - Bit-Perfect Audiofiele Streaming voor Mac, iPhone, Windows & Android",
      "meta.index.desc": "MuStreamer is nu ook beschikbaar voor Windows 10/11 en Android naast Mac, iPhone en iPad: 24-bit/192 kHz Bit-Perfect, 3 modi (Pure FLAC, Cloud Direct, Lokale WAV), Qobuz, 50.000+ FLAC-radio's & Hi-Fi tools.",
      "meta.privacy.title": "Privacybeleid — MuStreamer",
      "meta.privacy.desc": "Privacybeleid van MuStreamer: volledige gegevensbescherming, geen tracking, inloggegevens lokaal bewaard.",
      "meta.support.title": "Support & FAQ — MuStreamer",
      "meta.support.desc": "MuStreamer Ondersteuning: veelgestelde vragen, UPnP-gids en contact.",
      "meta.community.title": "Beoordelingen & Suggesties Forum — MuStreamer",
      "meta.community.desc": "Officieel MuStreamer Beoordelingen- & Suggestiesforum: plaats een sterrenbeoordeling, stel nieuwe Hi-Fi-functies voor en lees directe antwoorden van de ontwikkelaar.",
      "nav.features": "Kenmerken",
      "nav.tools": "Hi-Fi Tools",
      "nav.story": "Ons Verhaal",
      "nav.specs": "Specificaties",
      "nav.support": "Support",
      "nav.community": "Reviews & Forum",
      "nav.privacy": "Privacybeleid",
      "nav.cta": "Download App",
      "nav.backToApp": "Terug naar App",
      "nav.menu": "Menu",
      "hero.otherPlatforms": "Andere platforms",
      "hero.title": "Nieuw leven voor uw Hi&#8209;Fi-systeem.<br><span class=\"text-gradient\">Geen enkel geluidscompromis.</span>",
      "hero.lead": "Speel <strong>Qobuz</strong> en eigen bestanden tot <strong>24-bit/192 kHz</strong> af op je UPnP-streamer. Luister ook naar live radio, podcasts en muziek van je NAS.",
      "hero.macPrevious": "Oudere versie",
      "hero.macRecommended": "Aanbevolen DMG",
      "hero.macCaption": "Mac Direct · 1.2.4 (15)",
      "hero.macStore": "Download (.dmg)",
      "hero.iosCaption": "Download in de",
      "hero.discoverBtn": "Ontdek Functies",
      "hero.subtitle": "Beschikbaar voor <strong>macOS 14+</strong>, <strong>iOS &amp; iPadOS 17+</strong>, <strong>Windows 10/11 (64-bit)</strong>, <strong>Android 8.0+</strong> en <strong>Linux x86_64</strong> &bull; UPnP / DLNA Bit-Perfect.",
      "hero.macTip": "<strong>Mac</strong> · Open het <code>.dmg</code>-bestand en sleep MuStreamer Direct naar Programma’s. Zoek naar updates in het appmenu. &bull; <strong>Windows</strong> pak de <code>.zip</code> uit en start <code>mustreamer.exe</code> (SmartScreen: <em>Meer informatie &rarr; Toch uitvoeren</em>) &bull; <strong>Android</strong> open het <code>.apk</code>-bestand en sta installatie toe &bull; <strong>Linux</strong> maak de <code>.AppImage</code> uitvoerbaar en start hem, of pak de <code>.tar.gz</code> uit en start <code>./mustreamer</code>.",
      "hero.comingSoon": "Nu beschikbaar voor <strong>Mac, iPhone, iPad, Windows &amp; Android</strong>!",
      "features.title": "Ontworpen door en voor Audiofielen",
      "features.subtitle": "Alle bronnen en technologieën om de grenzen van oude protocollen te overwinnen en van elke muzikale nuance te genieten.",
      "features.c7Title": "Wereldwijde Live Radio (50.000+)",
      "features.c7Desc": "Zenders uit 224 landen en audiofiele lossless FLAC-streams met live titelweergave. Bewaar Favorieten, stel 6 snelle P1–P6 Presets in, voeg eigen URL's toe en exporteer/importeer .M3U-back-ups.",
      "features.c8Title": "Podcasts &amp; Afleveringen van de Dag",
      "features.c8Desc": "Hitlijsten voor Italië en Wereldwijd, directe zoekfunctie en volledige afleveringen streamen op iPhone, Mac, AirPlay en UPnP-streamers met -15s / +30s sprongen en favoriete shows.",
      "features.c9Title": "Lokale Hi-Res Bestanden &amp; Studio-Engine",
      "features.c9Desc": "Blader door USB-sticks, externe schijven en mappen op Mac, iPhone en iPad en speel FLAC, WAV, AIFF, ALAC en MP3 er rechtstreeks vanaf, zonder kopiëren, ook op je netwerkstreamer. Het nieuwe studiopaneel schakelt met één tik tussen WAV Bit-Perfect, Native FLAC, max. sample rate (44.1–192 kHz) en RAM Pre-buffering.",
      "features.c1Title": "100% Bit-Perfect & Hi-Res",
      "features.c1Desc": "Audiogegevens bereiken uw installatie zonder resampling of compressie, tot 192 kHz / 24-bit.",
      "features.c2Title": "Slimme Lokale Decodering",
      "features.c2Desc": "Laat uw Mac of iPhone zware bestanden decoderen bij streamers met een oudere CPU (zoals de 1e gen. Naim Mu-so) voor een vloeiende weergave zonder haperingen.",
      "features.c3Title": "Qobuz Geïntegreerd",
      "features.c3Desc": "Direct toegang tot volledige catalogi, Studio Masters en favorieten in één app.",
      "features.c4Title": "Uitgebreid UPnP / DLNA Protocol",
      "features.c4Desc": "Directe detectie van netwerkstreamers met voorspellende anti-jitter buffering.",
      "features.c5Title": "Equalizer & Akoestische Correctie",
      "features.c5Desc": "10-bands parametrische equalizer voor perfecte afstemming op uw luisterruimte.",
      "features.c6Title": "Hi-Fi Dark Interface",
      "features.c6Desc": "Stijlvol ontwerp in titaniumzwart en Hi-Fi-oranje met haarscherpe albumhoezen.",
      "tools.badge": "Meetlaboratorium",
      "tools.title": "Een Suite Precisie-instrumenten",
      "tools.subtitle": "Geïntegreerde akoestische analyse- en kalibratietools.",
      "tools.c1Title": "Analoge VU-Meter",
      "tools.c1Desc": "Volg in realtime het RMS-niveau en de dynamische pieken per stereokanaal.",
      "tools.c2Title": "Spectrumanalysator (RTA)",
      "tools.c2Desc": "Bekijk geluidsenergie van 20 Hz tot ruim 20 kHz en ontdek kamerresonanties.",
      "tools.c3Title": "SPL-Geluidsmeter op Luisterpositie",
      "tools.c3Desc": "Meet de geluidsdruk in dB(A) en dB(C) via de microfoon van uw Mac of iPhone.",
      "tools.c4Title": "Roze Ruis & Toongenerator",
      "tools.c4Desc": "Genereer roze ruis, witte ruis of sinustonen (20 Hz – 20 kHz) voor luidsprekerkalibratie.",
      "story.badge": "Achter de schermen",
      "story.title": "Waarom MuStreamer werd gecreëerd",
      "story.p1": "Als gebruiker van een ouder All-in-One systeem (de iconische eerste generatie <strong>Naim Mu-so</strong>) heb ik het geluid altijd fantastisch gevonden, maar drie beperkingen vielen op:",
      "story.li1": "<strong>Geen native Qobuz-integratie</strong>",
      "story.li2": "<strong>Wisselvallige wifi-stabiliteit</strong> zonder ethernetkabel",
      "story.li3": "<strong>Een verouderde processor</strong> die moeite had met zware Hi-Res streams",
      "story.p2": "Bestaande UPnP-apps waren vaak traag, instabiel en gedateerd.",
      "story.p3": "Daarom ontstond <strong>MuStreamer</strong>: snel, modern en voorzien van een <em>analoge VU-meter</em>, <em>RTA-spectrumanalysator</em>, <em>SPL-meter</em> en <em>signaalgenerator</em>, met Qobuz-integratie.",
      "story.p4": "Kies flexibel voor decodering op Mac/iPhone of via de interne DAC — altijd strikt <strong>Bit-Perfect</strong>.",
      "story.p5": "Ik hoop dat MuStreamer uw installatie nieuw leven inblaast. Uw feedback via Instellingen is altijd welkom! 😊",
      "story.role": "Bedenker en Ontwikkelaar van MuStreamer",
      "specs.badge": "Technische Gegevens",
      "specs.title": "Compatibiliteit & Specificaties",
      "specs.subtitle": "Technische details van het MuStreamer-ecosysteem.",
      "specs.thParam": "Parameter",
      "specs.thSpec": "Ondersteunde Specificatie",
      "specs.r1Label": "Maximale Resolutie",
      "specs.r1Val": "<strong>24-bit / 192 kHz</strong> (Hi-Res Studio Master Bit-Perfect)",
      "specs.r2Label": "Audioformaten",
      "specs.r3Label": "Diensten &amp; Bronnen",
      "specs.r3Val": "<strong>Qobuz</strong> (Hi-Res FLAC) &bull; <strong>50.000+ Live Radio</strong> (incl. FLAC) &bull; <strong>RSS Podcasts</strong> &bull; <strong>Lokale Bestanden</strong>",
      "specs.r4Label": "Uitvoerprotocol",
      "specs.r4Val": "UPnP AV / DLNA MediaRenderer 1.0/2.0, AirPlay &amp; USB/Lokale DAC (WAV Bit-Perfect / Native FLAC)",
      "specs.r5Label": "Platformen",
      "specs.r5Soon": "🪟 <strong>Windows 10/11 (64-bit)</strong> &bull; 🤖 <strong>Android 8.0+</strong> — Nu beschikbaar (v1.2)!",
      "specs.r6Label": "Talen &amp; Versie",
      "specs.r6Val": "<strong>10 talen</strong> (IT, EN, FR, DE, ES, PT, NL, JA, ZH) &bull; <strong>iPhone / iPad v1.2.1</strong> &bull; <strong>Mac v1.2.4</strong> &bull; <strong>Windows, Android &amp; Linux v1.2.3</strong>",
      "footer.home": "Home",
      "footer.privacy": "Privacybeleid",
      "footer.support": "Support & Contact",
      "footer.copy": "&copy; 2026 MuStreamer. Alle rechten voorbehouden.",
      "footer.disclaimer": "<em>Juridische kennisgeving & Handelsmerken:</em> Naim, Mu-so en Qobuz zijn gedeponeerde handelsmerken van hun respectievelijke eigenaars en worden uitsluitend genoemd ter beschrijving en compatibiliteit.",
      "privacy.badge": "Officieel Document",
      "privacy.title": "Privacybeleid",
      "privacy.updated": "Laatst bijgewerkt: 24 december 2026",
      "privacy.s1Title": "1. Onze Privacyfilosofie",
      "privacy.s1Text": "<strong>MuStreamer verzamelt GEEN persoonlijke gegevens, slaat NIETS op externe servers op en verkoopt NIETS aan derden</strong>.",
      "privacy.s2Title": "2. Inloggegevens (Qobuz)",
      "privacy.s2Intro": "Wanneer u inlogt:",
      "privacy.s2Li1": "Tokens worden <strong>rechtstreeks en versleuteld (HTTPS / TLS 1.3)</strong> uitgewisseld met officiële servers.",
      "privacy.s2Li2": "Gegevens blijven <strong>uitsluitend lokaal op je apparaat</strong> bewaard in de systeemkluis (Apple Keychain, Windows Credential Manager en Android Keystore met AES-GCM).",
      "privacy.s2Li3": "Er gaan nooit gegevens via tussenliggende servers.",
      "privacy.s3Title": "3. Lokaal Netwerk (UPnP / DLNA)",
      "privacy.s3Text": "Apparaatdetectie vindt <strong>volledig plaats binnen uw eigen netwerk (LAN)</strong>.",
      "privacy.s4Title": "4. Microfoon & SPL-Meter",
      "privacy.s4Text": "<strong>Er wordt geen audio opgenomen of verzonden</strong>; alle verwerking gebeurt direct in het werkgeheugen.",
      "privacy.s4bTitle": "5. Live Radio, Podcasts en Lokale Audiobestanden",
      "privacy.s4bText": "Favoriete radiozenders, P1–P6 Presets, aangepaste URL's en opgeslagen Podcasts blijven uitsluitend op je apparaat opgeslagen. Audiostreams maken rechtstreeks verbinding tussen je apparaat en de gekozen zender of RSS-feed zonder tussenliggende servers. Wanneer je <strong>Lokale Audiobestanden</strong> (FLAC, WAV, AIFF, ALAC, MP3) opent, leest MuStreamer ze uitsluitend via de veilige machtigingen van Apple Sandbox / Bestanden-app: geen enkel lokaal bestand wordt ooit geüpload of gedeeld.",
      "privacy.new6Title": "6. Camera en het scannen van cd's en vinyl (iPhone, iPad en Mac)",
      "privacy.new6Text": "De camera gaat alleen aan wanneer je een plaat of cd scant, om de streepjescode of de tekst op de hoes te lezen. De herkenning gebeurt op je apparaat: <strong>afbeeldingen worden niet opgeslagen of verzonden</strong>. Om het album te vinden, stuurt MuStreamer alleen de streepjescode of de gelezen woorden naar Qobuz. Kent Qobuz de code niet, dan vraagt MuStreamer het aan MusicBrainz, een openbare muziekdatabase.",
      "privacy.new7Title": "7. Luisterdagboek, MuWrapped en Muziekpaspoort (iPhone, iPad en Mac)",
      "privacy.new7Text": "Beoordelingen, notities en datums in het Luisterdagboek blijven <strong>alleen op je apparaat</strong> en je kunt ze op elk moment verwijderen. Ook de statistieken van MuWrapped en Muziekpaspoort, die uit staan totdat je ze inschakelt, blijven op het apparaat. Beoordelingen en notities komen alleen bij MuAI terecht als je de speciale optie inschakelt: dan gaan ze naar de AI-dienst die je zelf hebt gekozen, zonder datums of de naam van de streamer. Als je in het Paspoort het land van een artiest opzoekt, stuurt MuStreamer alleen de naam van de artiest naar MusicBrainz.",
      "privacy.new8Title": "8. Foto's, songteksten, podcasts en radio: waarmee de app verbinding maakt",
      "privacy.new8Text": "Om artiestenfoto's, songteksten, podcasts en radiozenders te tonen, zoekt de app openbare informatie op bij externe diensten: Deezer (artiestenfoto's), LRCLIB (songteksten), iTunes van Apple (podcasts en hoezen), Radio Browser (zendergids), Wikipedia en MusicBrainz (informatie over artiesten). Zij ontvangen alleen wat nodig is voor de zoekopdracht, zoals titel en artiest, en je IP-adres, zoals bij elke internetverbinding. <strong>MuStreamer stuurt hun nooit je naam, je account of je luistergeschiedenis.</strong>",
      "privacy.s5Title": "9. Geen Tracking of Cookies van Derden",
      "privacy.s5Text": "Geen advertentietrackers of analytics van derden.",
      "privacy.s6Title": "10. Privacycontact",
      "privacy.s6Text": "Mail naar <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a> of bezoek onze <a href=\"support.html\" style=\"color: var(--accent-light); text-decoration: underline;\">supportpagina</a>.",
      "support.badge": "Hulp & Community",
      "support.title": "Support & Veelgestelde Vragen",
      "support.subtitle": "Hulp nodig bij het instellen? Bekijk hier de meest gestelde vragen.",
      "support.q1Title": "1. Hoe verbind ik mijn streamer of Naim Mu-so?",
      "support.q1Text": "Zorg dat je Mac, iPhone, iPad, Windows-pc of Android op <strong>hetzelfde Wi-Fi- of Ethernet-netwerk</strong> zit als je streamer. MuStreamer vindt automatisch elk apparaat via multi-NIC SSDP/UPnP en toont of je streamer op Ethernet of Wi-Fi zit.",
      "support.q2Title": "2. Hoe werken de 3 modi: Pure FLAC, Cloud Direct en Lokale WAV?",
      "support.q2Text": "In <em>Diagnose &amp; Audio Engine</em> (Apple, Windows en Android) kies je uit <strong>3 audiofiele modi</strong>:<br>&bull; <strong>Lokale WAV (LPCM + 64-Bit DSP)</strong>: Decodeert in RAM, past 64-bit EQ, Crossfeed en Fase toe, en streamt ongecomprimeerde WAV met HTTP Range Seek.<br>&bull; <strong>Pure FLAC (Pass-Through)</strong>: Bit-voor-bit lokale HTTP-brug tot 24-bit/192 kHz.<br>&bull; <strong>Cloud Direct (Zero-Proxy)</strong>: Stuurt de CDN-URL rechtstreeks naar de streamer.",
      "support.q3Title": "3. Is Bit-Perfect altijd gegarandeerd?",
      "support.q3Text": "Ja, zonder ongewenste resampling tot 24-bit / 192 kHz.",
      "support.q4Title": "4. Welke abonnementen heb ik nodig?",
      "support.q4Text": "Je kunt inloggen met je normale Qobuz-abonnement (Studio/Sublime). De <strong>50.000+ Live Radiozenders</strong>, <strong>Podcasts</strong> en het afspelen van <strong>Lokale Audiobestanden</strong> werken daarentegen <strong>gratis en zonder abonnement</strong>.",
      "support.q5NewTitle": "5. Wat is nieuw in Apple v1.1 en Windows / Android v1.2?",
      "support.q5NewText": "Met <strong>MuStreamer v1.1 (macOS / iOS / iPadOS)</strong> en <strong>v1.2 (Windows 10/11 &amp; Android)</strong>:<br>&bull; <strong>Volledige Windows 10/11 &amp; Android ondersteuning</strong>: donkere Liquid Glass UI, multi-NIC UPnP/DLNA, 3 streamingmodi, VU-meters, FFT, 64-bit DSP en <code>&plusmn;5%</code> volumestappen.<br>&bull; <strong>Live Radio &amp; Podcasts</strong>: 50.000+ zenders (incl. FLAC), 6 presets P1–P6, <code>.M3U</code> backup en RSS Podcasts.<br>&bull; <strong>Lokale Bestanden &amp; Direct Seek</strong>: directe weergave van <code>FLAC, WAV, AIFF, ALAC, MP3</code> met HTTP Range Seek &amp; Ethernet/Wi-Fi diagnose.",
      "support.q5Title": "6. Hoe kan ik een suggestie sturen of een probleem melden?",
      "support.q5Text": "Via <strong>Feedback sturen</strong> in Instellingen of per e-mail naar <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a>.",
      "support.bannerTitle": "Nog vragen?",
      "support.bannerText": "Wij reageren snel op iedere muziekliefhebber.",
      "support.bannerBtn": "Neem contact op via E-mail",
      "community.badge": "Audiofiele Community • Forum & Reviews",
      "community.title": "Beoordelingen, Suggesties & Forum",
      "community.subtitle": "Een eigen plek voor dagelijkse MuStreamer-luisteraars: deel je ervaring met je Hi-Fi-systeem, stel nieuwe functies voor of start een discussie. Elk bericht gaat rechtstreeks naar de ontwikkelaar; reviews worden hier pas na controle gepubliceerd.",
      "community.appStoreBtn": "★ Ook beoordelen in App Store",
      "community.formTitle": "Schrijf een Review of Suggestie",
      "community.formSubtitle": "Je bericht wordt direct per e-mail naar Gianluca (ontwikkelaar van MuStreamer) gestuurd om met officieel antwoord te publiceren.",
      "community.emailAlertTag": "🔔 E-mailmelding Actief",
      "community.lblName": "Je Naam of Bijnaam *",
      "community.lblEmail": "Je E-mail (voor melding bij antwoord) *",
      "community.lblSetup": "Je Hi-Fi-set / Streamer (optioneel)",
      "community.lblCategory": "Type Bijdrage",
      "community.catReview": "⭐ Luisterervaring / Review",
      "community.catSuggestion": "💡 Functiesuggestie",
      "community.catQuestion": "🎧 Technische Vraag / UPnP-setup",
      "community.catBug": "🐛 Probleem Melden",
      "community.lblRating": "Algemene Beoordeling",
      "community.lblTitle": "Titel van Review of Onderwerp *",
      "community.lblMessage": "Je Bericht *",
      "community.submitBtn": "Plaatsen & Ontwikkelaar Melden",
      "community.formPrivacyNote": "Je e-mailadres wordt nooit openbaar getoond; het dient enkel om je te verwittigen zodra Gianluca reageert.",
      "community.threadsTitle": "Community-discussies & Reviews",
      "community.threadsBadge": "Officiële Antwoorden Actief",
      "community.devBadge": "👨‍💻 Gianluca • Maker & Ontwikkelaar van MuStreamer",
      "nav.platforms": "Windows, Android &amp; Linux",
      "hero.winCaption": "Gratis voor PC",
      "hero.winStore": "Windows (.zip)",
      "hero.andCaption": "Gratis APK-download",
      "hero.andStore": "Android (.apk)",
      "hero.linCaption": "Gratis download",
      "hero.linStore": "Linux (AppImage)",
      "plat.badge": "Grote Release • Compleet Ecosysteem",
      "plat.title": "Nu ook beschikbaar voor <span class=\"text-gradient\">Windows, Android &amp; Linux</span>",
      "plat.subtitle": "De volledige 24-bit/192 kHz Bit-Perfect engine, 3 audiofiele modi en studiomeettools komen naast Mac, iPhone en iPad nu ook naar Windows-pc's, Linux-pc's en Android-apparaten.",
      "plat.winTag": "WINDOWS DESKTOP • 64-BIT",
      "plat.winTitle": "MuStreamer voor Windows Desktop",
      "plat.winDesc": "Bedien je Hi-Fi systeem rechtstreeks vanaf je Windows-pc met dezelfde donkere Liquid Glass-interface, multi-NIC SSDP-ontdekking (Ethernet + Wi-Fi) en ingebouwde lossless HTTP-proxy.",
      "plat.winB1": "3 Modi: <strong>Pure FLAC</strong> (Pass-Through), <strong>Cloud Direct</strong> en <strong>Lokale WAV + 64-bit DSP</strong>",
      "plat.winB2": "Automatische multi-adapter LAN/VPN-scan met Ethernet-diagnose &amp; live ping",
      "plat.winB3": "Vintage VU-meters, FFT-spectrum, Dynamic Range (DR), 10-bands EQ &amp; Mini-Speler",
      "plat.winBtn": "Download Windows v1.2.3 (.zip)",
      "plat.winReq": "x64 Native • UPnP / DLNA",
      "plat.andTag": "HI-RES ANDROID APP",
      "plat.andTitle": "MuStreamer voor Android Smartphones &amp; Tablets",
      "plat.andDesc": "Neem Qobuz Studio Master, 50.000+ FLAC-radiozenders, Podcasts en lokale bestanden overal mee naartoe met 24-bit/192 kHz Bit-Perfect streaming naar Naim Mu-so en elk UPnP-systeem.",
      "plat.andB1": "Nauwkeurige volumeregeling in stappen van <strong>&plusmn;5%</strong> &amp; Directe HTTP Range Seek",
      "plat.andB2": "Naadloze gapless wachtrij, Hi-Res hoezen en 6 Radio Presets P1–P6",
      "plat.andB3": "Realtime Wi-Fi jittermonitor en Ethernet/Wi-Fi streamerstatus",
      "plat.andBtn": "Download Android-APK v1.2.3 (.apk)",
      "plat.andReq": "Smartphones &amp; Tablets",
      "plat.linTag": "LINUX-DESKTOP • X86_64",
      "plat.linTitle": "MuStreamer voor Linux-pc's",
      "plat.linDesc": "Dezelfde desktop-app op Ubuntu, Debian en Linux Mint: GStreamer-audio-engine, herkenning van USB-DAC's, USB-sticks en externe schijven voor Lokale bestanden, donker GTK-venster.",
      "plat.linB1": "Draagbare AppImage of <strong>.tar.gz</strong>-archief, geen installatie nodig",
      "plat.linB2": "3 Modi: <strong>Puur FLAC</strong>, <strong>Cloud Direct</strong> en <strong>Lokale WAV + 64-bit DSP</strong> naar UPnP/DLNA- en OpenHome-streamers",
      "plat.linB3": "Hi-Fi Display op volledig scherm (<strong>F11</strong>), 10 talen en automatische tests op Ubuntu 24.04",
      "plat.linBtn": "Linux v1.2.3 downloaden (.AppImage)",
      "plat.linTar": "of .tar.gz",
      "plat.linReq": "Ubuntu 24.04+ / Debian 13+ • x86_64",
      "modal.contactBtn": "Link / Support aanvragen",
      "modal.guideBtn": "Gids &amp; FAQ",
      "modal.winTitle": "MuStreamer v1.2 voor Windows Desktop",
      "modal.winBody": "De Windows 10/11 (64-bit) v1.2 build is direct te downloaden als .zip-archief: pak de hele map uit en start mustreamer.exe (SmartScreen: Meer informatie -> Toch uitvoeren). Bevat multi-NIC UPnP, 3 Bit-Perfect modi en studiotools.",
      "modal.winReqs": "<strong>Vereisten:</strong> Windows 10 / 11 (x64) &bull; Lokaal Wi-Fi- of Ethernet-netwerk naar je UPnP/DLNA-streamer",
      "modal.andTitle": "MuStreamer v1.2 voor Android",
      "modal.andBody": "De Android v1.2 app is direct als ondertekend .apk-bestand via deze website te downloaden: 24-bit/192 kHz Bit-Perfect streaming naar Naim Mu-so &amp; UPnP/DLNA, ±5% volumestappen, HTTP Range Seek, 50.000+ FLAC-radio's en Wi-Fi diagnose.",
      "modal.andReqs": "<strong>Vereisten:</strong> Android 8.0+ (ARM64) &bull; Smartphone of Tablet op lokaal Wi-Fi-netwerk"
    },
    "ja": {
      "meta.muroom.title": "MuRoom — あなたの部屋ではどう響く？ | MuStreamer",
      "meta.muroom.desc": "MuRoom は部屋の音響を検討できる MuStreamer の機能です。部屋を再現してオーディオ機器を配置し、さまざまなレイアウトを 3D で比較できます。",
      "mr.new": "新機能",
      "mr.question": "あなたの部屋ではどう響く<em>？</em>",
      "mr.lead": "部屋の寸法を入力すると、MuRoom がスピーカーの配置や聴きやすい座席の位置を提案します。",
      "mr.discover": "MuRoom を見る",
      "mr.intro": "ソファを動かす前に、ここで試そう。",
      "mr.summary": "MuRoom は部屋の音響を検討できる MuStreamer の機能です。部屋を再現してオーディオ機器を配置し、さまざまなレイアウトを 3D で比較できます。",
      "mr.tour": "使い方",
      "mr.draw": "リビングを描く",
      "mr.drawText": "幅、奥行き、高さを入力し、ドアや窓、ラグ、家具を追加します。平面図にスピーカーを配置し、いつも聴いている場所を指定しましょう。",
      "mr.plan": "2D 平面図",
      "mr.view": "3D 表示",
      "mr.compare": "どこを変えますか？",
      "mr.compareText": "ソファが壁際にあると、低音が強くなりすぎることがあります。部屋の改善機能で、ソファの移動先とその理由を確認しましょう。モデルで試した後は、聴き慣れた曲で確かめてください。",
      "mr.demo": "平面図で試す",
      "mr.move": "ソファの上で座る位置を変えて、左右のスピーカーまでの距離を確認しましょう。中央では等距離になります。このデモはサンプルの部屋の位置関係を示しています。",
      "mr.seat": "リスニング位置",
      "mr.left": "左スピーカー",
      "mr.right": "右スピーカー",
      "mr.center": "中央に戻す",
      "mr.more": "平面図以外の機能",
      "mr.build": "家具を動かさずに配置を考えられますか？",
      "mr.buildText": "はい。空の部屋または現在の配置から始めて、家具の位置を固定できます。用途は音楽、テレビ、またはその両方から選べます。",
      "mr.gear": "オーディオ機器を登録するには？",
      "mr.gearText": "システム画面でソース機器、アンプ、スピーカーを追加します。MuRoom がアンプとスピーカーの仕様を比較し、相性の確認をサポートします。",
      "mr.ai": "MuAI には何を聞けますか？",
      "mr.aiText": "例えば「ソファを動かさずに低音を抑えるには？」と質問できます。MuAI を設定すると、部屋に合わせた提案について相談したり、購入予算を指定したりできます。",
      "mr.listen": "耳で確かめるには？",
      "mr.listenText": "お気に入りの曲でガイド付きリスニングテストを始めましょう。声が中央に聞こえるか、低音を聴き分けられるか、音場に奥行きがあるか、高音で聴き疲れするかを確認します。回答に基づいて MuRoom が調整方法を提案します。",
      "mr.mic": "マイクは必要ですか？",
      "mr.micText": "推定値は部屋のモデルから計算されます。実測値と比較したい場合はマイク測定を選択してください。テストを開始すると、Mac が 20 Hz から 20 kHz まで変化する音を 5 秒間再生します。その後、周波数特性と残響時間を確認できます。",
      "mr.start": "Mac で MuRoom を開く",
      "mr.startText": "MuStreamer の Mac Direct 版でサイドバーから MuRoom を選択します。非表示の場合は設定で再び有効にできます。",
      "mr.download": "Mac 版をダウンロード",
      "signal.badge": "ビットパーフェクト信号経路",
      "signal.title": "ストリーマーへ届く3つのビットパーフェクト経路",
      "signal.subtitle": "音源から端末、ストリーマーまでの信号経路を選択できます。リサンプリングなしで最大24bit / 192kHzをDACへ届けます。",
      "signal.switchAria": "ストリーマー送信モード",
      "signal.diagramAria": "音源からストリーマーまでの信号経路アニメーション図",
      "signal.modeWav": "ローカルWAV",
      "signal.modeFlac": "ピュアFLAC",
      "signal.modeCloud": "クラウド直接",
      "signal.svgSource": "Qobuz・ラジオ・ファイル",
      "signal.svgSourceMeta": "最大 24-bit / 192 kHz",
      "signal.svgDevice": "お使いの端末",
      "signal.svgStreamer": "ストリーマー",
      "signal.svgStreamerMeta": "DAC・スピーカー",
      "signal.svgDevWav": "デコード + 64bit DSP",
      "signal.svgDevFlac": "HTTP 1:1 透過ブリッジ",
      "signal.svgDevCloud": "URLのみ送信",
      "signal.svgWireWav": "リニアWAV 24/192",
      "signal.svgWireFlac": "オリジナルFLAC 1:1",
      "signal.svgWireCloudArc": "サービスからHTTPS",
      "signal.svgWireCloudCtrl": "URLのみ",
      "signal.bestWav": "旧型ストリーマー・64bit DSPに最適",
      "signal.bestFlac": "標準ビットパーフェクト・軽量ネットワーク",
      "signal.bestCloud": "最新ストリーマー・省電力に最適",
      "signal.descWav": "<strong>ローカルWAV:</strong> 端末側でFLACをビットパーフェクトLPCM WAVへデコード（64bit DSP・EQ・クロスフィード対応）して送信。初代Naim Mu-soなど処理性能が限られる旧型ストリーマーに最適です。",
      "signal.descFlac": "<strong>ピュアFLAC:</strong> 元のFLACデータを透過HTTPブリッジ経由でバイト単位そのまま転送（デコードなし・RAMバッファなし）。ストリーマー内蔵DACが直接デコードします。",
      "signal.descCloud": "<strong>クラウド直接:</strong> 端末はURLのみを送り、ストリーマーがQobuzからHTTPSで直接取得します（HTTP専用機はFLACブリッジへ自動切替）。再生中はスマホをスリープ・オフにできます。",
      "community.emptyTitle": "最初のレビューはあなたから",
      "community.emptyText": "ここには、MuStreamerを実際にお使いの方が上のフォームから送信し、開発者が承認した<strong>本物のレビューのみ</strong>を掲載します。レビューを創作したり改変したりすることは一切ありません。MuStreamerをお使いですか？ぜひご感想をお聞かせください！",
      "community.emptyCta": "レビューを書く",
      "notice.short": "TIDAL 一時停止中",
      "notice.hide": "お知らせを非表示",
      "notice.tidal": "<strong>TIDALのサポートは一時的に停止しています。</strong>TIDALとの公式な連携に向けて取り組んでいます。Qobuz、ライブラジオ、ポッドキャスト、ローカルファイルは通常どおりご利用いただけます。",
      "notice.close": "お知らせを閉じる",
      "meta.index.title": "MuStreamer 1.2 - Mac、iPhone、Windows、Android向け Bit-Perfect ハイレゾオーディオ",
      "meta.index.desc": "MuStreamerがついにWindows 10/11とAndroidにも対応！Mac・iPhone・iPadを含め、24-bit/192 kHz Bit-Perfect、3つのストリーミングモード（Pure FLAC・Cloud Direct・Local WAV）、Qobuz・5万局以上のFLACラジオに対応。",
      "meta.privacy.title": "プライバシーポリシー — MuStreamer",
      "meta.privacy.desc": "MuStreamer プライバシーポリシー：個人データの収集や追跡は一切なく、認証情報はMacやiPhoneのローカルに安全に保存されます。",
      "meta.support.title": "サポート & FAQ — MuStreamer",
      "meta.support.desc": "MuStreamer サポートセンター：よくある質問、UPnP接続ガイド、お問い合わせ。",
      "meta.community.title": "レビュー＆ご要望フォーラム — MuStreamer",
      "meta.community.desc": "MuStreamer公式レビュー＆ご要望フォーラム：星評価レビューの投稿、新機能の提案、開発者からの直接返信をご覧いただけます。",
      "nav.features": "特徴",
      "nav.tools": "Hi-Fi ツール",
      "nav.story": "開発ストーリー",
      "nav.specs": "仕様",
      "nav.support": "サポート",
      "nav.community": "レビュー＆フォーラム",
      "nav.privacy": "プライバシー",
      "nav.cta": "アプリを入手",
      "nav.backToApp": "アプリに戻る",
      "nav.menu": "メニュー",
      "hero.otherPlatforms": "その他のプラットフォーム",
      "hero.title": "Hi&#8209;Fiシステムに、新たな息吹を。<br><span class=\"text-gradient\">音質への妥協はゼロ。</span>",
      "hero.lead": "UPnPストリーマーで<strong>Qobuz</strong>やお手持ちの音源を最大<strong>24ビット/192 kHz</strong>で再生。ラジオの生放送、ポッドキャスト、NASの音楽もひとつのプレーヤーで楽しめます。",
      "hero.macPrevious": "旧バージョン",
      "hero.macRecommended": "DMG がおすすめ",
      "hero.macCaption": "Mac Direct · 1.2.4 (15)",
      "hero.macStore": "ダウンロード (.dmg)",
      "hero.iosCaption": "ダウンロード：",
      "hero.discoverBtn": "機能を見る",
      "hero.subtitle": "<strong>macOS 14+</strong>、<strong>iOS &amp; iPadOS 17+</strong>、<strong>Windows 10/11 (64-bit)</strong>、<strong>Android 8.0+</strong>、<strong>Linux x86_64</strong>対応 &bull; UPnP / DLNA Bit-Perfect。",
      "hero.macTip": "<strong>Mac</strong> · <code>.dmg</code>を開き、MuStreamer Direct を「アプリケーション」にドラッグします。アプリのメニューからアップデートを確認できます。 &bull; <strong>Windows</strong>は<code>.zip</code>を展開して<code>mustreamer.exe</code>を起動（SmartScreen: <em>詳細情報 &rarr; 実行</em>） &bull; <strong>Android</strong>は<code>.apk</code>を開いてインストールを許可 &bull; <strong>Linux</strong>は<code>.AppImage</code>に実行権限を付けて起動、または<code>.tar.gz</code>を展開して<code>./mustreamer</code>を起動。",
      "hero.comingSoon": "<strong>Mac・iPhone・iPad・Windows・Android</strong> で提供開始！",
      "features.title": "オーディオファイルによる、オーディオファイルのための設計",
      "features.subtitle": "旧世代プロトコルの限界を超え、音楽の微細なニュアンスまで余すことなく楽しむためのすべての音源と技術を搭載。",
      "features.c7Title": "世界中のライブラジオ (50,000+)",
      "features.c7Desc": "224カ国の放送局とオーディオファイル向けロスレスFLACストリームをライブ曲名表示付きで再生。お気に入り保存、P1–P6プリセット、カスタムURL登録、.M3Uバックアップの書き出し/読み込みに対応。",
      "features.c8Title": "ポッドキャスト &amp; 今日のエピソード",
      "features.c8Desc": "イタリア＆グローバルランキング、高速検索、iPhone・Mac・AirPlay・UPnPストリーマーでのフルエピソード再生に対応。-15秒 / +30秒スキップやお気に入り番組管理も完備。",
      "features.c9Title": "ローカルHi-Res再生 &amp; スタジオエンジン",
      "features.c9Desc": "Mac、iPhone、iPadでUSBメモリ・外付けディスク・フォルダを参照し、FLAC・WAV・AIFF・ALAC・MP3をコピーせずに直接再生。ネットワークストリーマーにも対応。新しいスタジオパネルからWAV Bit-Perfect、ネイティブFLAC、最大サンプルレート（44.1–192 kHz）、RAMプリバッファリングをワンタップで切り替え可能。",
      "features.c1Title": "100% Bit-Perfect & ハイレゾ対応",
      "features.c1Desc": "不要なリサンプリングやビット落ち、ダイナミックレンジ圧縮を行わず、最大192 kHz / 24-bitの原音を忠実に伝送します。",
      "features.c2Title": "インテリジェント・ローカルデコード",
      "features.c2Desc": "初代Naim Mu-soのようにCPU負荷に弱いストリーマーでも、MacやiPhone側でデコード処理を引き受けることで、途切れのない安定した再生を実現します。",
      "features.c3Title": "Qobuz 統合",
      "features.c3Desc": "アプリから離れることなく、膨大なハイレゾカタログやStudio Master、お気に入りアルバムへダイレクトにアクセス。",
      "features.c4Title": "拡張 UPnP / DLNA プロトコル",
      "features.c4Desc": "ネットワークストリーマーやWi-Fi DACを瞬時に検出。ジッター対策の予測バッファにより無線環境でも安定動作します。",
      "features.c5Title": "イコライザー & 音響補正",
      "features.c5Desc": "10バンド・パラメトリックイコライザーにより、お部屋の音響特性に合わせた精密なチューニングが可能です。",
      "features.c6Title": "Hi-Fi ダークインターフェース",
      "features.c6Desc": "チタニウムブラックとHi-Fiオレンジを基調とした洗練されたUI。高精細なアートワークと直感的な操作性を実現。",
      "tools.badge": "音響測定ラボ",
      "tools.title": "精密測定ツールスイート",
      "tools.subtitle": "単なるプレーヤーにとどまらず、本格的な音響解析・キャリブレーションツールを内蔵。",
      "tools.c1Title": "アナログ VUメーター",
      "tools.c1Desc": "国際規格に準拠した針の追従特性により、左右チャンネルのRMSレベルとダイナミックピークをリアルタイムに監視。",
      "tools.c2Title": "リアルタイム・スペクトラムアナライザー (RTA)",
      "tools.c2Desc": "20 Hz〜20,000 Hz超の音響エネルギーを可視化し、部屋の定在波や低域の膨らみを把握できます。",
      "tools.c3Title": "リスニングポイント SPL音圧計",
      "tools.c3Desc": "MacやiPhoneのマイクを使い、試聴位置での音圧（dB(A) / dB(C)）を正確に測定します。",
      "tools.c4Title": "ピンクノイズ & テストトーン発生器",
      "tools.c4Desc": "ピンクノイズ、ホワイトノイズ、連続可変サイン波（20 Hz〜20 kHz）を出力し、スピーカー調整に活用できます。",
      "story.badge": "開発の舞台裏",
      "story.title": "MuStreamer 誕生の理由",
      "story.p1": "長年にわたり初代 <strong>Naim Mu-so</strong> オールインワンシステムを愛用してきましたが、音質は素晴らしい一方で、時とともに3つの大きな壁に直面しました：",
      "story.li1": "<strong>Qobuzへのネイティブ非対応</strong>",
      "story.li2": "有線LANが使えない環境での<strong>初代Wi-Fiの不安定さ</strong>",
      "story.li3": "重いハイレゾ音源を途切れなく処理するには<strong>力不足になった内蔵CPU</strong>",
      "story.p2": "高音質ストリーミングにはUPnPを使うしかありませんでしたが、既存のアプリは動作が重く不安定で、デザインや機能面でも物足りないものばかりでした。",
      "story.p3": "こうして生まれたのが<strong>MuStreamer</strong>です。音楽を愛するリスナーの視点から、高速かつモダンな操作性に加え、<em>アナログVUメーター</em>、<em>RTA</em>、<em>音圧計</em>、<em>テスト信号発生器</em>を搭載し、Qobuzの両方に対応しました。",
      "story.p4": "さらに、デコード処理をMac/iPhone側に任せて機器の負荷を完全に解放するか、内蔵DACに任せるかを自由に選択可能。どちらの場合も厳格な<strong>Bit-Perfect</strong>伝送を維持します。",
      "story.p5": "MuStreamerが皆さんのオーディオ機器に新たな命を吹き込むことを願っています。設定画面のフィードバック欄からいつでもご意見をお寄せください！😊",
      "story.role": "MuStreamer 考案者・開発者",
      "specs.badge": "技術仕様",
      "specs.title": "互換性 & スペック",
      "specs.subtitle": "MuStreamer エコシステムの詳細仕様。",
      "specs.thParam": "項目",
      "specs.thSpec": "対応仕様",
      "specs.r1Label": "最大解像度",
      "specs.r1Val": "<strong>24-bit / 192 kHz</strong> (Hi-Res Studio Master Bit-Perfect)",
      "specs.r2Label": "対応フォーマット",
      "specs.r3Label": "対応サービス &amp; 音源",
      "specs.r3Val": "<strong>Qobuz</strong> (Hi-Res FLAC) &bull; <strong>50,000+ ライブラジオ</strong> (FLAC対応) &bull; <strong>RSSポッドキャスト</strong> &bull; <strong>ローカルファイル</strong>",
      "specs.r4Label": "出力プロトコル",
      "specs.r4Val": "UPnP AV / DLNA MediaRenderer 1.0/2.0、AirPlay、USB/ローカルDAC（WAV Bit-Perfect / ネイティブFLAC）",
      "specs.r5Label": "対応プラットフォーム",
      "specs.r5Soon": "🪟 <strong>Windows 10/11 (64-bit)</strong> &bull; 🤖 <strong>Android 8.0+</strong> — リリース開始 (v1.2)！",
      "specs.r6Label": "対応言語 &amp; バージョン",
      "specs.r6Val": "<strong>10言語対応</strong> (IT, EN, FR, DE, ES, PT, NL, JA, ZH) &bull; <strong>iPhone / iPad v1.2.1</strong> &bull; <strong>Mac v1.2.4</strong> &bull; <strong>Windows, Android &amp; Linux v1.2.3</strong>",
      "footer.home": "ホーム",
      "footer.privacy": "プライバシーポリシー",
      "footer.support": "サポート & お問い合わせ",
      "footer.copy": "&copy; 2026 MuStreamer. All rights reserved.",
      "footer.disclaimer": "<em>法的通知・商標について：</em> Naim、Mu-so、およびQobuzは各社の登録商標であり、互換性および説明の目的でのみ記載されています。MuStreamerはHi-Fiコミュニティのために開発された独立系アプリケーションです。",
      "privacy.badge": "公式ドキュメント",
      "privacy.title": "プライバシーポリシー",
      "privacy.updated": "最終更新日：2026年12月24日",
      "privacy.s1Title": "1. プライバシーに関する基本方針",
      "privacy.s1Text": "お客様の聴取履歴や個人情報はお客様だけのものです。<strong>MuStreamerは個人データや再生統計を外部サーバーに収集・保存したり、第三者に販売したりすることは一切ありません</strong>。",
      "privacy.s2Title": "2. ストリーミングサービスの認証情報 (Qobuz)",
      "privacy.s2Intro": "アプリ内でログインを行う際：",
      "privacy.s2Li1": "認証トークンは端末とQobuz公式サーバー間で<strong>直接かつ暗号化（HTTPS / TLS 1.3）</strong>して通信されます。",
      "privacy.s2Li2": "認証情報は<strong>お使いの端末内にのみ</strong>各OSの暗号化キーストア（macOS/iOS Keychain、Windows Credential Manager、Android Keystore AES-GCM）で安全に保管されます。",
      "privacy.s2Li3": "ログイン情報が開発者サーバー等を経由することはありません。",
      "privacy.s3Title": "3. ローカルネットワーク再生 (UPnP / DLNA)",
      "privacy.s3Text": "機器の検出は<strong>ご自宅のローカルネットワーク（LAN）内のみで完結</strong>し、外部へ送信されません。",
      "privacy.s4Title": "4. マイクとSPL音圧計の権限",
      "privacy.s4Text": "<strong>音声データの録音・保存・送信は一切行われません</strong>。デシベル計測後に揮発メモリから即座に破棄されます。",
      "privacy.s4bTitle": "5. ライブラジオ・ポッドキャスト・ローカル音声ファイル",
      "privacy.s4bText": "お気に入りのラジオ局、P1–P6プリセット、カスタムURL、保存したポッドキャストはすべてお使いのデバイス内にのみ保存されます。音声ストリームは中継サーバーを介さず、デバイスから選択した放送局またはRSSフィードへ直接接続されます。<strong>ローカル音声ファイル</strong>（FLAC、WAV、AIFF、ALAC、MP3）を開く際はAppleのサンドボックス／ファイルアプリの安全な権限のみを使用し、ローカルファイルが外部へアップロード・共有されることは一切ありません。",
      "privacy.new6Title": "6. カメラとCD・レコードのスキャン（iPhone、iPad、Mac）",
      "privacy.new6Text": "カメラは、ディスクをスキャンするときにだけ起動し、バーコードまたはジャケットの文字を読み取ります。認識はお使いのデバイス上で行われ、<strong>画像が保存・送信されることはありません</strong>。アルバムを探すために、MuStreamerはバーコードまたは読み取った文字だけをQobuzに送信します。Qobuzに該当するコードがない場合は、公開音楽データベースのMusicBrainzに問い合わせます。",
      "privacy.new7Title": "7. リスニング日記、MuWrapped、音楽パスポート（iPhone、iPad、Mac）",
      "privacy.new7Text": "日記の評価、メモ、日付は<strong>お使いのデバイスにのみ</strong>保存され、いつでも削除できます。MuWrappedと音楽パスポートの統計は、有効にするまでオフになっており、こちらもデバイス内にのみ保存されます。評価とメモがMuAIに渡るのは、専用のオプションをオンにした場合だけです。その場合は、日付とストリーマー名を除いて、お選びのAIサービスに送信されます。パスポートでアーティストの国を調べるとき、MuStreamerがMusicBrainzに送信するのはアーティスト名だけです。",
      "privacy.new8Title": "8. 写真、歌詞、ポッドキャスト、ラジオ：アプリの接続先",
      "privacy.new8Text": "アーティスト写真、歌詞、ポッドキャスト、ラジオを表示するために、アプリは外部サービスの公開情報を検索します：Deezer（アーティスト写真）、LRCLIB（歌詞）、AppleのiTunes（ポッドキャストとジャケット）、Radio Browser（ラジオ局一覧）、WikipediaとMusicBrainz（アーティスト情報）。送信されるのは、曲名やアーティスト名など検索に必要な情報と、あらゆるインターネット接続と同様にIPアドレスだけです。<strong>お名前、アカウント、再生履歴が送信されることはありません。</strong>",
      "privacy.s5Title": "9. トラッキング・サードパーティCookie一切なし",
      "privacy.s5Text": "広告トラッカー、Google Analytics、行動分析ライブラリは一切含まれていません。",
      "privacy.s6Title": "10. プライバシーに関するお問い合わせ",
      "privacy.s6Text": "ご質問は <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a> までご連絡いただくか、<a href=\"support.html\" style=\"color: var(--accent-light); text-decoration: underline;\">サポートページ</a>をご覧ください。",
      "support.badge": "サポート & コミュニティ",
      "support.title": "サポート & よくある質問",
      "support.subtitle": "設定方法やご提案がありましたら、以下のFAQおよびお問い合わせ窓口をご利用ください。",
      "support.q1Title": "1. Naim Mu-so やネットワークストリーマーへの接続方法は？",
      "support.q1Text": "Mac・iPhone・iPad・Windows PC・Androidがオーディオ機器と<strong>同じWi-FiまたはEthernetネットワーク</strong>に接続されていることを確認してください。マルチNIC SSDP/UPnPで自動検出し、有線/Wi-Fiの接続状態も診断画面で確認できます。",
      "support.q2Title": "2. 3つのモード（Pure FLAC・Cloud Direct・Local WAV）の違いは？",
      "support.q2Text": "Apple・Windows・Android各版の<em>診断＆オーディオエンジン</em>パネルから<strong>3つの高音質モード</strong>を選べます：<br>&bull; <strong>Local WAV（LPCMデコード + 64-Bit DSP）</strong>：端末RAMでデコードし、64-bit EQやクロスフィードを適用して非圧縮WAV + HTTP Rangeシークで送信。<br>&bull; <strong>Pure FLAC（パススルー）</strong>：24-bit/192 kHz FLACをローカルHTTPブリッジ経由で無劣化転送。<br>&bull; <strong>Cloud Direct</strong>：対応機器へCDN URLを直接引き渡し端末負荷を最小化。",
      "support.q3Title": "3. Bit-Perfect 再生は常に保証されますか？",
      "support.q3Text": "はい。不要なソフトウェア・リサンプリングは行わず、24-bit / 96〜192 kHzのデータをビット単位で維持します。",
      "support.q4Title": "4. Qobuzのどのプランが必要ですか？",
      "support.q4Text": "通常のQobuz（Studio/Sublime）アカウントでログインできます。なお、<strong>50,000+ライブラジオ</strong>、<strong>ポッドキャスト</strong>、および<strong>ローカル音声ファイル再生</strong>は<strong>サブスクリプション不要・無料</strong>でお楽しみいただけます。",
      "support.q5NewTitle": "5. Apple v1.1 と Windows / Android v1.2 の新機能は？",
      "support.q5NewText": "<strong>MuStreamer v1.1 (macOS / iOS / iPadOS)</strong> および <strong>v1.2 (Windows 10/11・Android)</strong> の主な進化：<br>&bull; <strong>Windows 10/11 &amp; Android フル対応</strong>：ダークLiquid Glass UI、マルチNIC UPnP/DLNA、3モード送信、VUメーター、FFT、64-bit DSP、<code>&plusmn;5%</code>精度ボリューム。<br>&bull; <strong>ライブラジオ＆Podcast</strong>：224カ国50,000+局（FLAC対応）、プリセットP1–P6、<code>.M3U</code>保存・読込。<br>&bull; <strong>ローカル音源＆即時シーク</strong>：<code>FLAC/WAV/AIFF/ALAC/MP3</code>のダイレクト再生とHTTP Rangeシーク、Ethernet/Wi-Fi診断。",
      "support.q5Title": "6. 要望や不具合の報告はどこから送れますか？",
      "support.q5Text": "アプリ内の設定にある<strong>フィードバックを送信</strong>、またはメール <a href=\"mailto:mustreamer@outlook.it\" style=\"color: var(--accent-light); font-weight: 600;\">mustreamer@outlook.it</a> にて随時受け付けております。",
      "support.bannerTitle": "その他ご質問がありますか？",
      "support.bannerText": "すべてのオーディオ愛好家の皆様へ迅速にお返事いたします。",
      "support.bannerBtn": "メールでお問い合わせ",
      "community.badge": "オーディオファイル・コミュニティ • フォーラム＆レビュー",
      "community.title": "レビュー・ご要望＆フォーラム",
      "community.subtitle": "MuStreamerを日々ご愛用の皆様のためのページです。Hi-Fiシステムのレビュー、新機能の提案、ディスカッションをお寄せください。メッセージは開発者に直接届き、レビューは確認後にのみここに掲載されます。",
      "community.appStoreBtn": "★ App Storeでもレビューを書く",
      "community.formTitle": "レビューまたはご要望を投稿",
      "community.formSubtitle": "メッセージはリアルタイムで開発者Gianlucaへメール送信され、公式返信とともに掲載されます。",
      "community.emailAlertTag": "🔔 メール通知オン",
      "community.lblName": "お名前・ニックネーム *",
      "community.lblEmail": "メールアドレス（返信通知用）*",
      "community.lblSetup": "お使いのHi-Fi機器・ストリーマー（任意）",
      "community.lblCategory": "投稿カテゴリー",
      "community.catReview": "⭐ リスニングレビュー",
      "community.catSuggestion": "💡 新機能のご要望",
      "community.catQuestion": "🎧 技術的なご質問 / UPnP設定",
      "community.catBug": "🐛 不具合のご報告",
      "community.lblRating": "総合評価",
      "community.lblTitle": "レビュー・スレッドのタイトル *",
      "community.lblMessage": "メッセージ本文 *",
      "community.submitBtn": "投稿して開発者へ通知する",
      "community.formPrivacyNote": "メールアドレスが公開されることは一切ありません。Gianlucaからの返信通知のみに使用されます。",
      "community.threadsTitle": "コミュニティのレビュー＆スレッド",
      "community.threadsBadge": "開発者公式返信あり",
      "community.devBadge": "👨‍💻 Gianluca • MuStreamer 開発者",
      "nav.platforms": "Windows・Android・Linux",
      "hero.winCaption": "PC版 無料ダウンロード",
      "hero.winStore": "Windows (.zip)",
      "hero.andCaption": "APK 無料ダウンロード",
      "hero.andStore": "Android (.apk)",
      "hero.linCaption": "無料ダウンロード",
      "hero.linStore": "Linux (AppImage)",
      "plat.badge": "メジャーリリース • クロスプラットフォーム",
      "plat.title": "<span class=\"text-gradient\">Windows・Android・Linux</span> 版がついに登場",
      "plat.subtitle": "24-bit/192 kHz Bit-Perfectエンジン、3つのハイレゾ送信モード、スタジオ計測ツール一式が、Mac・iPhone・iPadに加えてWindows PC、Linux PC、Android端末でも利用可能に。",
      "plat.winTag": "WINDOWS デスクトップ • 64-BIT",
      "plat.winTitle": "MuStreamer for Windows Desktop",
      "plat.winDesc": "同じLiquid GlassダークUI、マルチNIC SSDP自動検出（Ethernet + Wi-Fi）、内蔵ロスレスHTTPプロキシにより、Windows PCからHi-Fi機器を自在にコントロール。",
      "plat.winB1": "3モード搭載：<strong>Pure FLAC</strong>（パススルー）、<strong>Cloud Direct</strong>、<strong>Local WAV + 64-bit DSP</strong>",
      "plat.winB2": "マルチアダプタLAN/VPN対応の自動検出＆Ethernet回線・リアルタイムPing診断",
      "plat.winB3": "アナログVUメーター、FFTスペクトラム、Dynamic Range (DR)、10バンドEQ、ミニプレーヤー",
      "plat.winBtn": "Windows v1.2.3 をダウンロード (.zip)",
      "plat.winReq": "x64 ネイティブ • UPnP / DLNA",
      "plat.andTag": "ハイレゾ ANDROID アプリ",
      "plat.andTitle": "MuStreamer for Android スマートフォン &amp; タブレット",
      "plat.andDesc": "Qobuz Studio Master、50,000+ FLACラジオ、Podcast、ローカル音源をポケットに。Naim Mu-soやUPnPストリーマーへ24-bit/192 kHz Bit-Perfect伝送。",
      "plat.andB1": "<strong>&plusmn;5%</strong>単位の高精度ボリューム操作＆即時HTTP Rangeシーク対応",
      "plat.andB2": "途切れないギャップレス再生キュー、高解像度ジャケット、ラジオP1–P6プリセット",
      "plat.andB3": "リアルタイムWi-Fiジッター計測＆ストリーマーのEthernet/Wi-Fi接続診断",
      "plat.andBtn": "Android APK v1.2.2 をダウンロード (.apk)",
      "plat.andReq": "スマホ &amp; タブレット対応",
      "plat.linTag": "LINUX デスクトップ • X86_64",
      "plat.linTitle": "Linux PC 版 MuStreamer",
      "plat.linDesc": "Ubuntu・Debian・Linux Mint で同じデスクトップアプリ：GStreamer オーディオエンジン、USB DAC の自動認識、ローカルファイル用の USB メモリと外付けドライブ、ダークな GTK ウィンドウ。",
      "plat.linB1": "ポータブルな AppImage または <strong>.tar.gz</strong> アーカイブ、インストール不要",
      "plat.linB2": "3つのモード：<strong>ピュア FLAC</strong>、<strong>クラウド直接</strong>、<strong>ローカル WAV + 64bit DSP</strong>（UPnP/DLNA・OpenHome ストリーマー向け）",
      "plat.linB3": "全画面 Hi-Fi Display（<strong>F11</strong>）、10言語、Ubuntu 24.04 での自動テスト",
      "plat.linBtn": "Linux v1.2.3 をダウンロード (.AppImage)",
      "plat.linTar": "または .tar.gz",
      "plat.linReq": "Ubuntu 24.04+ / Debian 13+ • x86_64",
      "modal.contactBtn": "リンク / サポートを依頼",
      "modal.guideBtn": "ガイド &amp; FAQ",
      "modal.winTitle": "MuStreamer v1.2 Windows デスクトップ版",
      "modal.winBody": "Windows 10/11 (64-bit) 版 v1.2 は .zip 形式で直接ダウンロード可能です。フォルダを展開して mustreamer.exe を実行してください（SmartScreen警告時は「詳細情報」→「実行」）。",
      "modal.winReqs": "<strong>動作環境：</strong> Windows 10 / 11 (x64) &bull; UPnP/DLNA機器との同一ローカルネットワーク",
      "modal.andTitle": "MuStreamer v1.2 Android版",
      "modal.andBody": "Android版 v1.2 は公式サイトから署名済み .apk ファイルとして直接ダウンロード可能です：24-bit/192 kHz Bit-Perfect伝送、±5%音量、即時シーク、5万局以上のFLACラジオ、Wi-Fi診断を搭載。",
      "modal.andReqs": "<strong>動作環境：</strong> Android 8.0以上 (ARM64) &bull; ローカルWi-Fi接続"
    }
  };

  // Snapshot dell'originale italiano dal DOM per non alterare mai le modifiche dell'utente
  const originalIT = {
    metaTitle: document.title,
    metaDesc: (document.getElementById("metaDesc") || {}).content || "",
    nodes: {}
  };

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && !(key in originalIT.nodes)) {
      originalIT.nodes[key] = el.innerHTML;
    }
  });

  function isValidLang(lang) {
    return lang && Object.prototype.hasOwnProperty.call(LANG_META, lang);
  }

  function getInitialLanguage() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      if (isValidLang(urlLang)) {
        return urlLang;
      }
    } catch (_) {}

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isValidLang(saved)) {
        return saved;
      }
    } catch (_) {}

    try {
      const navLang = (navigator.language || "").slice(0, 2).toLowerCase();
      if (isValidLang(navLang)) {
        return navLang;
      }
    } catch (_) {}

    return "it";
  }

  function syncInternalLinks(lang) {
    const internalPages = ["index.html", "privacy.html", "support.html", "community.html", "muroom.html"];
    document.querySelectorAll("a[href]").forEach((a) => {
      const rawHref = a.getAttribute("href");
      if (!rawHref || rawHref.startsWith("http") || rawHref.startsWith("mailto:") || rawHref.startsWith("#")) {
        return;
      }

      const [baseAndQuery, hash] = rawHref.split("#");
      const basePath = baseAndQuery.split("?")[0];
      if (!internalPages.includes(basePath)) {
        return;
      }

      const nextHref = lang === "it"
        ? basePath + (hash ? "#" + hash : "")
        : basePath + "?lang=" + encodeURIComponent(lang) + (hash ? "#" + hash : "");

      a.setAttribute("href", nextHref);
    });
  }

  function applyLanguage(lang, persist = true) {
    const safeLang = isValidLang(lang) ? lang : "it";
    const meta = LANG_META[safeLang];
    const page = document.documentElement.getAttribute("data-page") || "index";

    document.documentElement.lang = safeLang;

    const activeDict = TRANSLATIONS[safeLang] || TRANSLATIONS.it || {};
    if (safeLang === "it") {
      document.title = originalIT.metaTitle;
      const descEl = document.getElementById("metaDesc");
      if (descEl && originalIT.metaDesc) descEl.content = originalIT.metaDesc;

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (key && activeDict[key] !== undefined) {
          el.innerHTML = activeDict[key];
        } else if (key && key in originalIT.nodes) {
          el.innerHTML = originalIT.nodes[key];
        }
      });
    } else {
      const dict = TRANSLATIONS[safeLang] || TRANSLATIONS.en;
      const titleKey = `meta.${page}.title`;
      const descKey = `meta.${page}.desc`;
      if (dict[titleKey]) document.title = dict[titleKey];
      const descEl = document.getElementById("metaDesc");
      if (descEl && dict[descKey]) descEl.content = dict[descKey];

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (key && dict[key] !== undefined) {
          el.innerHTML = dict[key];
        } else if (key && TRANSLATIONS.it && TRANSLATIONS.it[key] !== undefined) {
          el.innerHTML = TRANSLATIONS.it[key];
        } else if (key && originalIT.nodes[key] !== undefined) {
          el.innerHTML = originalIT.nodes[key];
        }
      });
    }

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (!key) return;
      const val = (activeDict && activeDict[key] !== undefined)
        ? activeDict[key]
        : (TRANSLATIONS.it && TRANSLATIONS.it[key] !== undefined ? TRANSLATIONS.it[key] : "");
      if (val) el.setAttribute("aria-label", val);
    });

    // Aggiorna UI del selettore lingua e menu mobile
    const flagEl = document.getElementById("currentLangFlag");
    const codeEl = document.getElementById("currentLangCode");
    const btnEl = document.getElementById("langBtn");
    const menuEl = document.getElementById("langMenu");
    const mobileBtnEl = document.getElementById("mobileNavBtn");
    const mobileMenuEl = document.getElementById("mobileNavMenu");
    const mobilePagerEl = document.getElementById("mobileSectionPager");
    if (flagEl) flagEl.textContent = meta.flag;
    if (codeEl) codeEl.textContent = meta.code;
    if (btnEl) btnEl.setAttribute("aria-label", meta.aria);
    if (menuEl) menuEl.setAttribute("aria-label", meta.menuAria);
    if (mobileBtnEl) mobileBtnEl.setAttribute("aria-label", meta.pagesAria);
    if (mobileMenuEl) mobileMenuEl.setAttribute("aria-label", meta.pagesAria);
    if (mobilePagerEl) mobilePagerEl.setAttribute("aria-label", meta.pagerAria);

    document.querySelectorAll(".lang-option").forEach((opt) => {
      const isSelected = opt.getAttribute("data-lang") === safeLang;
      opt.classList.toggle("active", isSelected);
      opt.setAttribute("aria-selected", isSelected ? "true" : "false");
    });

    syncInternalLinks(safeLang);
    if (typeof syncMobileDock === "function") {
      syncMobileDock(safeLang);
    }
    if (typeof syncMobileNavLabels === "function") {
      syncMobileNavLabels();
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, safeLang);
      } catch (_) {}

      try {
        const url = new URL(window.location.href);
        if (safeLang === "it") {
          url.searchParams.delete("lang");
        } else {
          url.searchParams.set("lang", safeLang);
        }
        window.history.replaceState({}, "", url.toString());
      } catch (_) {}
    }

    try {
      document.dispatchEvent(new CustomEvent("mustreamer:langchange", { detail: { lang: safeLang } }));
    } catch (_) {}
  }

  // Inizializzazione Dropdown (Lingua + Navigazione Mobile) & Selettore Pagine Mobile
  window.MUSTREAMER_I18N = TRANSLATIONS;
  window.MUSTREAMER_T = function (key) {
    const lang = document.documentElement.lang || "it";
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key] !== undefined) {
      return TRANSLATIONS[lang][key];
    }
    if (TRANSLATIONS.it && TRANSLATIONS.it[key] !== undefined) {
      return TRANSLATIONS.it[key];
    }
    if (TRANSLATIONS.en && TRANSLATIONS.en[key] !== undefined) {
      return TRANSLATIONS.en[key];
    }
    return "";
  };

  // Rilevamento piattaforma mobile per mostrare il CTA primario piu' adatto (Android vs iOS)
  try {
    const ua = navigator.userAgent || "";
    document.documentElement.classList.add(/Android/i.test(ua) ? "device-android" : "device-ios");
  } catch (_) {}

  const MOBILE_SECTIONS = ["home", "features", "tools", "story", "specs"];
  const HASH_TO_SECTION = {
    "": "home",
    "#": "home",
    "#home": "home",
    "#muroom": "home",
    "#platforms": "home",
    "#download": "home",
    "#features": "features",
    "#audiophile-tools": "tools",
    "#tools": "tools",
    "#story": "story",
    "#specs": "specs"
  };
  const SECTION_TO_HASH = {
    home: "#home",
    features: "#features",
    tools: "#audiophile-tools",
    story: "#story",
    specs: "#specs"
  };

  const switcher = document.getElementById("langSwitcher");
  const langBtn = document.getElementById("langBtn");
  const mobileSwitcher = document.getElementById("mobileNavSwitcher");
  const mobileNavBtn = document.getElementById("mobileNavBtn");
  const mobileNavMenu = document.getElementById("mobileNavMenu");
  const currentMobilePageEl = document.getElementById("currentMobilePage");
  const mobilePrevBtn = document.getElementById("mobilePrevBtn");
  const mobileNextBtn = document.getElementById("mobileNextBtn");
  const mobilePrevLabel = document.getElementById("mobilePrevLabel");
  const mobileNextLabel = document.getElementById("mobileNextLabel");
  const mobilePagerIndicator = document.getElementById("mobilePagerIndicator");

  let activeMobileSection = "home";

  const mobileViewport = window.matchMedia("(max-width: 768px)");
  function isMobileViewport() {
    return mobileViewport.matches;
  }

  function getMobileTargetLabel(target) {
    if (!mobileNavMenu) return "";
    const opt = mobileNavMenu.querySelector(`.mobile-nav-option[data-mobile-target="${target}"] .mobile-nav-opt-label`);
    return opt ? opt.textContent.trim() : "";
  }

  function syncMobileNavLabels() {
    const page = document.documentElement.getAttribute("data-page") || "index";
    if (page !== "index") {
      if (currentMobilePageEl) {
        const subLabel = getMobileTargetLabel(page);
        if (subLabel) currentMobilePageEl.textContent = subLabel;
      }
      return;
    }

    if (currentMobilePageEl) {
      const lbl = getMobileTargetLabel(activeMobileSection);
      if (lbl) currentMobilePageEl.textContent = lbl;
    }

    const idx = MOBILE_SECTIONS.indexOf(activeMobileSection);
    if (mobilePagerIndicator) {
      mobilePagerIndicator.textContent = `${idx + 1} / ${MOBILE_SECTIONS.length}`;
    }
    if (mobilePrevBtn) {
      mobilePrevBtn.disabled = idx <= 0;
      if (mobilePrevLabel) {
        mobilePrevLabel.textContent = idx > 0 ? getMobileTargetLabel(MOBILE_SECTIONS[idx - 1]) : "";
      }
    }
    if (mobileNextBtn) {
      mobileNextBtn.disabled = idx >= MOBILE_SECTIONS.length - 1;
      if (mobileNextLabel) {
        mobileNextLabel.textContent = idx < MOBILE_SECTIONS.length - 1 ? getMobileTargetLabel(MOBILE_SECTIONS[idx + 1]) : "";
      }
    }
  }

  function activateMobileSection(section, options) {
    if (document.documentElement.getAttribute("data-page") !== "index") return;
    const opts = Object.assign({ scroll: true, updateHash: true }, options);
    const safeSection = MOBILE_SECTIONS.includes(section) ? section : "home";
    activeMobileSection = safeSection;

    document.querySelectorAll("main > section[data-mobile-section]").forEach((sec) => {
      sec.classList.toggle("mobile-active", sec.getAttribute("data-mobile-section") === safeSection);
    });

    if (mobileNavMenu) {
      mobileNavMenu.querySelectorAll(".mobile-nav-option[data-mobile-target]").forEach((item) => {
        item.classList.toggle("active", item.getAttribute("data-mobile-target") === safeSection);
      });
    }

    if (typeof syncMobileDockActive === "function") {
      syncMobileDockActive();
    }

    syncMobileNavLabels();

    const anchor = ["#platforms", "#download", "#muroom"].includes(opts.anchor) ? opts.anchor : "";
    const nextHash = anchor || (safeSection === "home" ? "" : SECTION_TO_HASH[safeSection]);
    if (opts.updateHash && nextHash !== window.location.hash) {
      const url = new URL(window.location.href);
      url.hash = nextHash;
      window.history.pushState(null, "", url);
    }

    if (opts.scroll) {
      const target = anchor && document.getElementById(anchor.slice(1));
      if (target) {
        target.scrollIntoView({ block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
  }

  function closeLangMenu() {
    if (!switcher || !langBtn) return;
    switcher.classList.remove("open");
    langBtn.setAttribute("aria-expanded", "false");
  }

  function closeMobileMenu() {
    if (!mobileSwitcher || !mobileNavBtn) return;
    mobileSwitcher.classList.remove("open");
    mobileNavBtn.setAttribute("aria-expanded", "false");
  }

  if (switcher && langBtn) {
    langBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeMobileMenu();
      const willOpen = !switcher.classList.contains("open");
      switcher.classList.toggle("open", willOpen);
      langBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    document.querySelectorAll(".lang-option").forEach((opt) => {
      opt.addEventListener("click", () => {
        const chosen = opt.getAttribute("data-lang");
        applyLanguage(chosen, true);
        closeLangMenu();
      });
    });
  }

  if (mobileSwitcher && mobileNavBtn && mobileNavMenu) {
    mobileNavBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeLangMenu();
      const willOpen = !mobileSwitcher.classList.contains("open");
      mobileSwitcher.classList.toggle("open", willOpen);
      mobileNavBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    mobileNavMenu.querySelectorAll(".mobile-nav-option").forEach((item) => {
      item.addEventListener("click", (e) => {
        const rawTarget = item.getAttribute("data-mobile-target");
        const target = rawTarget === "platforms" ? "home" : rawTarget;
        const rawHref = item.getAttribute("href") || "";
        const page = document.documentElement.getAttribute("data-page") || "index";
        if (page === "index" && MOBILE_SECTIONS.includes(target)) {
          e.preventDefault();
          if (isMobileViewport()) {
            activateMobileSection(target, { anchor: rawHref });
          } else {
            activateMobileSection(target, { scroll: false, anchor: rawHref });
            const el = document.getElementById(rawHref.slice(1));
            if (el) el.scrollIntoView({ block: "start" });
          }
        }
        closeMobileMenu();
      });
    });
  }

  const mobilePlatformsToggle = document.getElementById("mobilePlatformsToggle");
  const heroDownloadActions = document.getElementById("download");
  if (mobilePlatformsToggle && heroDownloadActions) {
    mobilePlatformsToggle.addEventListener("click", () => {
      const expanded = heroDownloadActions.classList.toggle("show-all-downloads");
      mobilePlatformsToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
      const dock = document.getElementById("iosBottomDock");
      if (expanded && dock && mobilePlatformsToggle.getBoundingClientRect().bottom > dock.getBoundingClientRect().top) {
        heroDownloadActions.scrollIntoView({ block: "start" });
      }
    });
  }

  // iOS-style Floating Bottom Tab Bar (visibile solo su schermi mobile <= 768px)
  const DOCK_ITEMS = [
    {
      target: "home",
      hrefIndex: "#home",
      hrefSub: "index.html#home",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"></path><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"></path></svg>'
    },
    {
      target: "features",
      hrefIndex: "#features",
      hrefSub: "index.html#features",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>'
    },
    {
      target: "tools",
      hrefIndex: "#audiophile-tools",
      hrefSub: "index.html#audiophile-tools",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>'
    },
    {
      target: "community",
      hrefIndex: "community.html",
      hrefSub: "community.html",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>'
    },
    {
      target: "support",
      hrefIndex: "support.html",
      hrefSub: "support.html",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'
    }
  ];

  let iosBottomDock = null;

  function ensureMobileDock() {
    if (iosBottomDock) return iosBottomDock;
    const page = document.documentElement.getAttribute("data-page") || "index";
    const nav = document.createElement("nav");
    nav.className = "ios-bottom-dock";
    nav.id = "iosBottomDock";
    nav.setAttribute("aria-label", "Navigazione rapida");

    const inner = document.createElement("div");
    inner.className = "ios-dock-inner";

    DOCK_ITEMS.forEach((item) => {
      const a = document.createElement("a");
      a.className = "ios-dock-item";
      a.setAttribute("data-dock-target", item.target);
      a.setAttribute("href", page === "index" ? item.hrefIndex : item.hrefSub);
      a.innerHTML = `<span class="ios-dock-icon">${item.icon}</span><span class="ios-dock-label"></span>`;

      if (page === "index" && MOBILE_SECTIONS.includes(item.target)) {
        a.addEventListener("click", (e) => {
          e.preventDefault();
          activateMobileSection(item.target, { scroll: true, updateHash: true });
          closeMobileMenu();
          closeLangMenu();
        });
      }

      inner.appendChild(a);
    });

    nav.appendChild(inner);
    document.body.appendChild(nav);
    iosBottomDock = nav;
    return nav;
  }

  function syncMobileDockActive() {
    if (!iosBottomDock) return;
    const page = document.documentElement.getAttribute("data-page") || "index";
    const activeKey = page === "index" ? activeMobileSection : page;
    iosBottomDock.querySelectorAll(".ios-dock-item").forEach((el) => {
      const isMatch = el.getAttribute("data-dock-target") === activeKey;
      el.classList.toggle("active", isMatch);
      if (isMatch) {
        el.setAttribute("aria-current", "page");
      } else {
        el.removeAttribute("aria-current");
      }
    });
  }

  function syncMobileDock(lang) {
    const dock = ensureMobileDock();
    const safeLang = isValidLang(lang) ? lang : "it";
    const meta = LANG_META[safeLang];
    const labels = (meta && meta.dock) || LANG_META.it.dock;
    dock.setAttribute("aria-label", meta.pagesAria || "Navigazione");
    dock.querySelectorAll(".ios-dock-item").forEach((el) => {
      const target = el.getAttribute("data-dock-target");
      const labelEl = el.querySelector(".ios-dock-label");
      if (labelEl && labels[target]) {
        labelEl.textContent = labels[target];
      }
    });
    syncMobileDockActive();
  }

  ensureMobileDock();

  if (document.documentElement.getAttribute("data-page") === "index") {
    // Su mobile la home è una scheda autonoma. Lascia le piattaforme dopo MuRoom.
    const roomBanner = document.getElementById("muroom");
    function placeRoomBanner() {
      const next = document.getElementById(isMobileViewport() ? "platforms" : "story");
      if (roomBanner && next && roomBanner.nextElementSibling !== next) next.before(roomBanner);
    }
    placeRoomBanner();

    const initialSection = HASH_TO_SECTION[window.location.hash] || "home";
    activateMobileSection(initialSection, { scroll: false, updateHash: false });
    if (isMobileViewport() && initialSection !== "home") {
      window.scrollTo(0, 0);
      window.addEventListener("load", () => {
        if (isMobileViewport()) window.scrollTo(0, 0);
      }, { once: true });
    }

    if (mobilePrevBtn) {
      mobilePrevBtn.addEventListener("click", () => {
        const idx = MOBILE_SECTIONS.indexOf(activeMobileSection);
        if (idx > 0) {
          activateMobileSection(MOBILE_SECTIONS[idx - 1], { scroll: true, updateHash: true });
        }
      });
    }

    if (mobileNextBtn) {
      mobileNextBtn.addEventListener("click", () => {
        const idx = MOBILE_SECTIONS.indexOf(activeMobileSection);
        if (idx < MOBILE_SECTIONS.length - 1) {
          activateMobileSection(MOBILE_SECTIONS[idx + 1], { scroll: true, updateHash: true });
        }
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      if (anchor.closest("#mobileNavMenu, #iosBottomDock")) return;
      anchor.addEventListener("click", (e) => {
        if (!isMobileViewport()) return;
        const target = HASH_TO_SECTION[anchor.getAttribute("href")];
        if (!target) return;
        e.preventDefault();
        activateMobileSection(target, { anchor: anchor.getAttribute("href") });
        closeMobileMenu();
      });
    });

    // La rotazione di un iPhone può passare dalla scheda singola alla pagina intera.
    mobileViewport.addEventListener("change", () => {
      placeRoomBanner();
      const hash = window.location.hash;
      if (!hash || !HASH_TO_SECTION[hash]) return;
      const section = HASH_TO_SECTION[hash];
      activateMobileSection(section, { scroll: false, updateHash: false });
      const id = hash === "#tools" ? "audiophile-tools" : hash.slice(1);
      document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
    });

    window.addEventListener("hashchange", () => {
      const target = HASH_TO_SECTION[window.location.hash] || "home";
      activateMobileSection(target, { scroll: isMobileViewport(), updateHash: false, anchor: window.location.hash });
    });
  }

  document.addEventListener("click", (e) => {
    if (switcher && !switcher.contains(e.target)) {
      closeLangMenu();
    }
    if (mobileSwitcher && !mobileSwitcher.contains(e.target)) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (switcher?.classList.contains("open")) langBtn?.focus();
      if (mobileSwitcher?.classList.contains("open")) mobileNavBtn?.focus();
      closeLangMenu();
      closeMobileMenu();
    }
  });

  // Applica lingua iniziale (senza alterare cronologia; popola chiavi dizionario anche per 'it')
  const initialLang = getInitialLanguage();
  if (initialLang !== "it") {
    applyLanguage(initialLang, false);
  } else {
    const itDict = TRANSLATIONS.it || {};
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && itDict[key] !== undefined) {
        el.innerHTML = itDict[key];
      }
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && itDict[key] !== undefined) {
        el.setAttribute("aria-label", itDict[key]);
      }
    });
    syncInternalLinks("it");
    syncMobileDock("it");
    syncMobileNavLabels();
    try {
      document.dispatchEvent(new CustomEvent("mustreamer:langchange", { detail: { lang: "it" } }));
    } catch (_) {}
  }
})();

/* ==============================================================================
   Avviso di servizio (TIDAL temporaneamente sospeso): chiudibile, ricordato per visitatore
   ============================================================================== */
(function () {
  "use strict";
  var KEY = "mustreamer_notice_tidal_v1_dismissed";
  var notice = document.getElementById("serviceNotice");
  if (!notice) return;
  var dismissed = false;
  try { dismissed = window.localStorage.getItem(KEY) === "1"; } catch (e) { dismissed = false; }
  if (dismissed) { notice.hidden = true; return; }
  var btn = document.getElementById("serviceNoticeClose");
  if (btn) {
    btn.addEventListener("click", function () {
      notice.classList.add("is-closing");
      try { window.localStorage.setItem(KEY, "1"); } catch (e) { /* storage non disponibile */ }
      window.setTimeout(function () { notice.hidden = true; }, 220);
    });
  }
})();

/* ==============================================================================
   Rifinitura grafica: header al passaggio di scorrimento + comparsa graduale sezioni
   ============================================================================== */
(function () {
  "use strict";
  var header = document.querySelector("header.site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  var targets = document.querySelectorAll(".section-head, .feature-card, .platform-card, .story-box, .specs-table");
  if (!targets.length) return;
  document.documentElement.classList.add("has-reveal");
  // Dopo la comparsa rimuove le classi, così gli effetti al passaggio del mouse tornano quelli originali
  var show = function (el) {
    el.classList.add("is-visible");
    window.setTimeout(function () { el.classList.remove("reveal", "is-visible"); }, 800);
  };
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        show(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  targets.forEach(function (el) {
    el.classList.add("reveal");
    var r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) { el.classList.remove("reveal"); } else { io.observe(el); }
  });
})();
