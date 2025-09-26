# 🚐 Camperisti Novelli

Un blog di viaggio moderno e responsive dedicato ai camperisti, costruito con Next.js 15, TypeScript e Tailwind CSS.

## ✨ Features

- 🎨 **Design moderno** con modalità chiara/scura
- 📱 **Completamente responsive** per tutti i dispositivi
- 🔍 **Ricerca in tempo reale** con Fuse.js
- 🗺️ **Mappa interattiva** con pinpoint dei viaggi
- 📷 **Carousel immagini** per ogni articolo
- 🚀 **SEO ottimizzato** con Open Graph e Schema.org
- ♿ **Accessibile** con navigazione da tastiera
- 🌙 **Dark/Light mode** con toggle animato
- 📊 **Google Analytics 4** integrato

## 🛠️ Tecnologie

- **Framework**: Next.js 15 con App Router
- **Linguaggio**: TypeScript
- **Styling**: Tailwind CSS con variabili CSS custom
- **Ricerca**: Fuse.js per ricerca client-side
- **Mappa**: Leaflet con React-Leaflet
- **Animazioni**: Framer Motion
- **Dati**: File JSON locale (senza database)
- **Deployment**: Pronto per Vercel/Netlify

## 🎨 Palette Colori

### Modalità Chiara - "Terra e Natura"
- **Primario**: `#2B7A78` (Teal profondo)
- **Secondario**: `#F4A261` (Arancione caldo)
- **Accento**: `#C07F00` (Ambra)

### Modalità Scura - "Avventura Notturna"
- **Primario**: `#64FFDA` (Teal luminoso)
- **Secondario**: `#FFB74D` (Arancione dorato)
- **Accento**: `#FFC107` (Oro brillante)

## 🚀 Installazione

1. **Clona il repository**
   ```bash
   git clone https://github.com/gigpir/camperisti-novelli-blog.git
   cd camperisti-novelli-blog
   ```

2. **Installa le dipendenze**
   ```bash
   npm install
   ```

3. **Avvia il server di sviluppo**
   ```bash
   npm run dev
   ```

4. **Apri il browser su** [http://localhost:3000](http://localhost:3000)

## 📁 Struttura del Progetto

```
src/
├── app/                    # Next.js App Router
│   ├── articoli/          # Pagine diari di viaggio
│   ├── guide/             # Pagine guide pratiche
│   ├── chi-siamo/         # Pagina about
│   ├── mappa/             # Mappa interattiva
│   └── layout.tsx         # Layout principale
├── components/            # Componenti React
├── contexts/              # Context providers (Theme)
├── types/                 # Definizioni TypeScript
└── utils/                 # Utility functions
public/
├── data.json              # Dati degli articoli
└── images/                # Immagini del sito
```

## 📝 Gestione Contenuti

I contenuti sono gestiti tramite il file `public/data.json`. Per aggiungere nuovi articoli:

1. **Aggiungi le immagini** nella cartella `public/images/articles/`
2. **Modifica `data.json`** aggiungendo il nuovo articolo:

```json
{
  "id": "006",
  "type": "viaggio",
  "title": "Nuovo Viaggio",
  "slug": "nuovo-viaggio",
  "excerpt": "Breve descrizione...",
  "content": "Contenuto completo...",
  "images": ["image1.jpg", "image2.jpg"],
  "category": "Italia",
  "tags": ["tag1", "tag2"],
  "author": "Andrea",
  "date": "2025-12-01",
  "featured": false,
  "location": { "lat": 45.4642, "lng": 9.19 }
}
```

## 🎯 Funzionalità Principali

### 🏠 Homepage
- Hero image fullscreen
- Sezione autori con foto
- Articoli in evidenza
- Ultimi articoli pubblicati

### 📖 Pagine Articoli
- Lista filtrata per tipo (viaggi/guide)
- Ricerca in tempo reale
- Layout responsive a griglia

### 📄 Articolo Singolo
- Carousel immagini con thumbnails
- Contenuto formattato
- Articoli correlati
- Metadata SEO ottimizzati

### 🗺️ Mappa Interattiva
- Visualizzazione di tutti i viaggi
- Filtri per tipo di contenuto
- Popup con anteprima articolo
- Click per aprire l'articolo completo

## 🌙 Dark Mode

Il dark mode è implementato con:
- Context Provider per stato globale
- Variabili CSS custom per i colori
- Persistenza in localStorage
- Transizioni fluide tra modalità

## 📊 Analytics & SEO

- **Google Analytics 4** configurato
- **Open Graph** meta tags
- **Schema.org** structured data
- **Sitemap** automatica
- **Robots.txt** ottimizzato

## 🚀 Deploy

### Vercel (Raccomandato)
1. Push su GitHub
2. Connetti repository su Vercel
3. Deploy automatico ad ogni push

### Netlify
1. Build del progetto: `npm run build`
2. Upload della cartella `out/`

## 🤝 Contribuire

1. Fork del progetto
2. Crea un branch (`git checkout -b feature/nuova-feature`)
3. Commit delle modifiche (`git commit -m 'Aggiunge nuova feature'`)
4. Push del branch (`git push origin feature/nuova-feature`)
5. Apri una Pull Request

## 📄 Licenza

Questo progetto è sotto licenza MIT. Vedi il file `LICENSE` per i dettagli.

## 👥 Autori

**Andrea & Martina** - *Camperisti Novelli*
- Instagram: [@camperistinovelli](https://instagram.com/camperistinovelli)

---

Fatto con ❤️ per la comunità dei camperisti