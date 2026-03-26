# Coffee Personality Quiz – Requirements
*Spec für den Build in Lektion 2.3*

---

## Persönlichkeits-Kaffee-Paarungen (4 Ergebnisse)

| Persönlichkeit | Kaffee | Tagline | Bild |
|---|---|---|---|
| **Bold Adventurer** | Double Espresso | "Du lebst für Intensität" | `public/espresso.jpg` |
| **Zen Minimalist** | Black Coffee, Single Origin | "Simpel. Klar. Perfekt." | `public/black-coffee.jpg` |
| **Social Butterfly** | Cappuccino | "Kaffee ist besser in Gesellschaft" | `public/cappuccino.jpg` |
| **Night Owl** | Red Eye (Kaffee + Espresso-Shot) | "Schlaf ist optional" | `public/red-eye.jpg` |

---

## Ergebnis-Anzeige

**Option A: Einzelne Empfehlung**
→ "Du bist ein Bold Adventurer! Dein Kaffee: Double Espresso."
→ Ein klares Ergebnis, kein Prozentsatz-Aufschlüsselung

---

## Visueller Stil

**Style 4 – Warm & Cozy**
- Hintergrund: Warmer Gradient (F5ECD7 → E8D5B7)
- Karte: Weißes Glas-Morphism mit Blur
- Schriften: Playfair Display (Überschriften) + Lato (Text)
- Akzentfarbe: Warmes Braun (#B5845A / #D4956A)
- Border-Radius: 24px (weich und einladend)
- Schatten: Weich, warm

---

## Icons & Bilder

- ✅ Emojis neben Antwortoptionen
- ✅ Kaffeebilder bei den Ergebnissen (aus `public/`)

---

## Quiz-Fragen (6 Fragen, Mix aus allem)

### Frage 1 – Lifestyle
**Es ist Freitagabend. Was machst du?**
- 🏔️ Spontan ein Abenteuer planen → **Bold Adventurer**
- 🧘 Allein, Stille, vielleicht meditieren → **Zen Minimalist**
- 🎉 Freunde anrufen – je mehr, desto besser → **Social Butterfly**
- 🌙 Nacht durchmachen, natürlich → **Night Owl**

### Frage 2 – Pop Culture
**Welcher Harry-Potter-Charakter bist du?**
- ⚡ Harry – immer mittendrin → **Bold Adventurer**
- 📖 Hermine – ruhig, fokussiert, präzise → **Zen Minimalist**
- 🧡 Ron – loyaler Freund, immer dabei → **Social Butterfly**
- 🐍 Snape – nachts am produktivsten → **Night Owl**

### Frage 3 – Abstrakt
**Du bestellst Pizza. Was passiert?**
- 🌶️ Extra scharf, experimentelle Topping-Kombi → **Bold Adventurer**
- ☁️ Margherita. Immer. Perfektion braucht nichts mehr → **Zen Minimalist**
- 🤝 Sammelbestellung für alle – du organisierst → **Social Butterfly**
- 🕛 Um Mitternacht, allein, kalt aus der Box → **Night Owl**

### Frage 4 – Lifestyle
**Dein idealer Urlaub?**
- 🧗 Klettern, trekken, Abenteuer → **Bold Adventurer**
- 🏔️ Einsame Hütte, Berge, keine Notifications → **Zen Minimalist**
- 🏖️ Gruppenreise mit vielen Freunden → **Social Butterfly**
- 🌃 Großstadt bei Nacht, Clubs, bis zum Morgen → **Night Owl**

### Frage 5 – Pop Culture
**Welche Netflix-Serie bist du?**
- 🎬 Breaking Bad – intensiv, kompromisslos → **Bold Adventurer**
- 🎋 Dark – tiefgründig, ruhig, komplex → **Zen Minimalist**
- 😂 Friends – warm, lustig, immer zusammen → **Social Butterfly**
- 👁️ Stranger Things – nachts schauen, natürlich → **Night Owl**

### Frage 6 – Abstrakt
**Dein Handy um 2 Uhr nachts?**
- 📵 Aus. Ich schlafe schon längst → **Zen Minimalist**
- 🔕 Lautlos, aber ich bin noch wach → **Bold Adventurer**
- 💬 Aktiv in 3 Gruppen-Chats → **Social Butterfly**
- 📱 Voll aufgeladen, ich fange gerade erst an → **Night Owl**

---

## Scoring-Logik

- Jede Antwort mappt zu genau einer Persönlichkeit
- Nach 6 Fragen: Persönlichkeit mit den meisten Punkten gewinnt
- Bei Gleichstand: erste führende Persönlichkeit wird angezeigt
- Ergebnis zeigt: Persönlichkeitsname + Kaffeeempfehlung + Tagline + Bild

---

## Tech Stack

- Next.js (React)
- Kein Backend benötigt – alles clientseitig
- Bilder lokal in `public/`
