# Le Details — Auto Detailing Vilniuje

Profesionalios auto detailingo studijos „LE DETAIL'S" internetinė svetainė.
Perkelta iš [Base44](https://base44.com) į savarankišką (standalone) projektą —
veikia be Base44 platformos.

## Technologijos

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Framer Motion** (animacijos)
- **React Router** (maršrutai)
- **lucide-react** (ikonos)

## Paleidimas lokaliai

```bash
npm install       # įdiegti priklausomybes
npm run dev       # paleisti dev serverį (http://localhost:5173)
npm run build     # sukurti produkcinę versiją (į /dist)
npm run preview   # peržiūrėti sukurtą versiją
```

Reikalinga **Node.js 18+**.

## Rezervacijų forma

Base44 backend'as (`base44.entities.Booking` ir `SendEmail`) pakeistas
paprastesniu, be serverio veikiančiu sprendimu:

1. **`mailto:` (numatytasis)** — paspaudus „Siųsti užklausą" atsidaro
   naudotojo el. pašto programa su užpildyta žinute į `auto.ledetails@gmail.com`.
   Veikia iškart, be jokio nustatymo.

2. **Web3Forms (rekomenduojama produkcijai)** — kad užklausos būtų
   siunčiamos automatiškai, be el. pašto programos:
   - Susikurkite nemokamą access key: <https://web3forms.com>
   - Nukopijuokite `.env.example` į `.env` ir įrašykite raktą:
     ```
     VITE_WEB3FORMS_KEY=jūsų-raktas
     ```
   - Perkraukite dev serverį / perbuildinkite.

El. pašto adresą galima pakeisti faile [`src/config.js`](src/config.js).

## Struktūra

```
src/
├── main.jsx              # įėjimo taškas
├── App.jsx               # maršrutai + Toaster
├── config.js             # el. paštas, Web3Forms raktas
├── index.css             # Tailwind + spalvų/šriftų temos
├── pages/
│   ├── Home.jsx          # pagrindinis puslapis
│   └── NotFound.jsx      # 404
└── components/
    ├── Navbar.jsx
    ├── HeroSection.jsx
    ├── ServicesSection.jsx / ServiceCard.jsx
    ├── FreeInspectionBanner.jsx
    ├── PricingSection.jsx
    ├── PortfolioSection.jsx
    ├── AboutSection.jsx
    ├── BookingSection.jsx
    ├── FooterSection.jsx
    ├── ScrollToTop.jsx
    └── ui/               # lengvasvorė toast sistema
```

## Nuotraukos

Šiuo metu nuotraukos ir logotipas kraunami iš Base44 CDN
(`media.base44.com`). Rekomenduojama jas parsisiųsti ir įkelti į `public/`
aplanką bei atnaujinti nuorodas komponentuose — taip svetainė nepriklausys
nuo Base44 serverių.

## Diegimas (deploy)

Projektas yra statinė svetainė — tinka bet kuris statinis hostingas:

- **Vercel** / **Netlify** — prijunkite GitHub repozitoriją, build komanda
  `npm run build`, output aplankas `dist`.
- **GitHub Pages**, **Cloudflare Pages** ir kt.

Domenas: [ledetails.lt](https://ledetails.lt)
