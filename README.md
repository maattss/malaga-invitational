# Barcelona Invitational 2027 🏌️‍♂️⛳️

Teaser for golfturen til Barcelona, 25. juni – 2. juli 2027. Innholdet ligger i
`src/data/teaser.ts` og `src/components/teaser/`.

Den fulle tursiden (fly, program, overnatting, regler) ligger klar bak teaseren, men
viser fortsatt Málaga 2026. Oppdater `src/data/trip.ts` og sett `showTeaser` til
`false` i `src/App.vue` når programmet er klart.

## Teknologi

- **Vue 3** + **TypeScript** (Vite)
- **Tailwind CSS** med **shadcn-vue**-stil komponenter
- Klient-side passord-gate (passord: `2026`)
- Deploy på **Vercel**

## Kom i gang

```bash
nvm use            # Node 20
npm install
npm run dev        # utviklingsserver
npm run build      # produksjonsbygg til dist/
npm run preview    # forhåndsvis bygget
```

## Innhold

All turdata ligger samlet i `src/data/trip.ts` - fly, program, baner, avreisetider,
LIV-info, regler og spillere. Rediger der for å oppdatere siden.

> Avreisetidene er estimater (tee-tid minus kjøring + buffer). Juster ved behov i datafila.
