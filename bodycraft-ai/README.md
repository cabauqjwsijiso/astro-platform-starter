## BodyCraft AI (Expo + TypeScript)

Caratteristiche iniziali:
- Navigazione a tab: Scan, Workouts, Nutrition, Progress, Chat
- Redux store con slice per utente, scansioni, allenamenti, nutrizione, progressi
- Stub ML (analisi scansione) e Firebase (config placeholder)
- Permessi iOS/Android per fotocamera e sensori

Sviluppo
1. Installazione
```bash
npm install
npm run start
```

2. iOS/Android/Web
```bash
npm run ios
npm run android
npm run web
```

3. Configurazione Firebase
Modifica `src/services/firebase.ts` con le tue credenziali. Per la produzione usa variabili ambiente sicure.

4. ML / Scansione 3D
Integra TensorFlow.js o TFLite (via plugin) all'interno di `src/ml/bodyScan.ts` e `ScanScreen`.

5. Generatore allenamenti
Personalizza `src/utils/workoutGenerator.ts` per adattare obiettivi, livello e analisi morfologica.

Privacy e sicurezza
- Usa `expo-secure-store` per segreti locali e token
- Mostra informative privacy e gestisci consenso esplicito per scansioni

