# Anderlands Rør AS - Landingsside

Landingsside for Anderlands Rør AS, en rørleggerbedrift på Stord.

## Teknologi

- **Framework:** Astro 4
- **Styling:** Tailwind CSS 3
- **Hosting:** Statisk (Vercel, Netlify, etc.)

## Kjøring lokalt

```bash
# Installer avhengigheter
npm install

# Start utviklingsserver
npm run dev

# Bygg for produksjon
npm run build

# Forhåndsvis produksjonsbygg
npm run preview
```

## Mappestruktur

```
src/
├── components/     # Gjenbrukbare komponenter
├── content/        # Data (services.json)
├── layouts/        # Sidelayouts
├── pages/          # Alle sider
│   └── tjenester/  # Dynamiske tjenestesider
└── styles/         # Global CSS

public/
├── images/         # Bilder (må fylles inn)
└── favicon.svg     # Nettstedikon
```

## Plassholdere som må byttes ut

Søk etter `PLASSHOLDER` i koden for å finne steder som må oppdateres:

| Type | Verdi | Filer |
|------|-------|-------|
| Telefon | `XXX XX XXX` / `+47XXXXXXXX` | Header, Footer, StickyPhone, Hero, Akutt, etc. |
| Org.nr | `XXX XXX XXX` | Footer, SEO |
| Adresse | `[Gateadresse]` | Footer, Kontakt, SEO |
| Erfaring | `X års erfaring` | WhyUs, Hero |
| Bilder | Plassholder-bokser | Alle sider |
| Testimonials | Eksempelnavn/tekst | Testimonials |
| Form endpoint | Simulert | ContactForm |
| Google Maps | Standard koordinater | Map |

## Skjema-oppsett

Kontaktskjemaet er satt opp med honeypot spam-beskyttelse. For å koble til et faktisk backend:

1. Opprett konto på [Formspree](https://formspree.io) eller lignende
2. Oppdater `.env` med form endpoint
3. Endre `action` i `ContactForm.astro`

## SEO

- Hver side har unik title og description
- JSON-LD LocalBusiness/Plumber schema på alle sider
- Open Graph og Twitter Cards
- Auto-generert sitemap
- robots.txt inkludert

## Fargepalett

| Navn | Hex | Bruk |
|------|-----|------|
| Primary | `#0F2A44` | Overskrifter, bakgrunner |
| Accent | `#B87333` | CTA, ikoner, lenker |
| Background | `#F8FAFC` | Sidebakgrunn |
| Text | `#1E293B` | Brødtekst |

## Lisens

Proprietær - Vestholm Group
