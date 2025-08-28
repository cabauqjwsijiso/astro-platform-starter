## BodyCraft AI (Expo React Native)

Prerequisiti:
- Node 18+ (consigliato 20+)
- Expo CLI (uso via `npx`)

Avvio sviluppo:
```
npm install
npm run start
```

Feature iniziali:
- Navigazione con stack + tab
- Redux Toolkit (utente, scansioni, allenamenti, nutrizione, progressi)
- Stub ML (TFJS, MoveNet), generatore allenamenti a corpo libero, calcolo BMR/TDEE
- Schermate base: Onboarding, Scan, Workout, Nutrition, Progress, Chat, Tutorial, Settings

Note ML:
- I pacchetti TFJS per React Native richiedono dispositivo/emulatore; sul web potrebbero non funzionare.
- Aggiorna i peer se cambi SDK Expo.

Sicurezza/Privacy:
- Configura Firebase via variabili `EXPO_PUBLIC_*` prima di build/test.

