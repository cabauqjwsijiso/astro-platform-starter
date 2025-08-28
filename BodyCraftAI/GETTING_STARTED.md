# Getting Started with BodyCraft AI 🚀

## Quick Start Guide

### 1. **Installazione**
```bash
# Clona il progetto (se da repository)
git clone <repository-url>
cd BodyCraftAI

# Installa dipendenze
npm install

# iOS - Installa CocoaPods
cd ios && pod install && cd ..
```

### 2. **Avvio dell'App**
```bash
# Avvia Metro bundler
npm start

# In un nuovo terminale - iOS
npm run ios

# In un nuovo terminale - Android
npm run android
```

### 3. **Login Demo**
Utilizza queste credenziali per testare l'app:
- **Email**: `demo@bodycraft.ai`
- **Password**: `demo123`

## 🎯 Funzionalità da Testare

### 📸 **Body Scanner**
1. Dalla home, tocca "Body Scan"
2. Concedi permessi camera
3. Segui le istruzioni per le 3 pose:
   - **Fronte**: Braccia leggermente distanziate dal corpo
   - **Lato**: Girati a destra mantenendo la posizione
   - **Dietro**: Girati completamente
4. Attendi l'analisi AI (simulata)
5. Visualizza risultati dettagliati:
   - Percentuale massa muscolare
   - Distribuzione grasso corporeo
   - Punti di debolezza
   - BMR calcolato

### 💪 **Generatore Allenamenti**
1. Tocca "Generate Workout" dalla home
2. Seleziona:
   - **Livello fitness**: Beginner/Intermediate/Advanced
   - **Obiettivi**: Muscle Gain, Weight Loss, Definition, Endurance
   - **Durata**: 15-60 minuti (slider)
   - **Aree target** (opzionale)
3. Tocca "Generate My Workout"
4. Attendi generazione AI personalizzata
5. Visualizza workout preview con:
   - Lista esercizi dettagliata
   - Sets, reps, durata per ogni esercizio
   - Istruzioni passo-passo
   - Calorie stimate
6. Opzioni:
   - **Start Workout**: Avvia sessione
   - **Save for Later**: Salva nella libreria
   - **Modify**: Torna al generatore

### 🍎 **Nutrition Dashboard**
1. Tocca "Nutrition" dalla home
2. Visualizza dashboard con:
   - **Calorie circolari**: Consumate vs obiettivo
   - **Macronutrienti**: Proteine, carboidrati, grassi
   - **Grafico distribuzione**: Torta macros
   - **Trend settimanale**: Grafico a barre
3. Azioni rapide:
   - **Add Food**: Registra pasto
   - **Log Water**: Aggiungi acqua
   - **Log Exercise**: Registra attività

### 🤖 **AI Chat**
1. Tocca "AI Coach" dalla home
2. Seleziona categoria:
   - **General**: Domande generali
   - **Workout**: Consigli allenamento
   - **Nutrition**: Consigli nutrizionali  
   - **Motivation**: Supporto motivazionale
3. Prova questi esempi:
   - "Come posso migliorare i miei push-up?"
   - "Quante proteine dovrei mangiare?"
   - "Ho bisogno di motivazione oggi"
   - "Crea un workout di 30 minuti"
4. Usa suggerimenti rapidi per iniziare

## 🎨 **Design e UI**

### Colori Principali
- **Primary**: `#667eea` (Blu-viola)
- **Secondary**: `#764ba2` (Viola)
- **Success**: `#4CAF50` (Verde)
- **Warning**: `#FF9800` (Arancione)
- **Error**: `#F44336` (Rosso)

### Gradienti
- **Primary**: `#667eea` → `#764ba2`
- **Success**: `#4CAF50` → `#45A049`
- **Accent**: `#4ECDC4` → `#44A08D`

### Tipografia
- **Headers**: Bold, 24-36px
- **Body**: Regular, 16px
- **Captions**: Medium, 12-14px

## 🔧 **Architettura Tecnica**

### State Management (Redux)
```typescript
// Store structure
{
  user: UserState,           // Autenticazione e profilo
  bodyScans: BodyScanState,  // Risultati scansioni
  workouts: WorkoutState,    // Allenamenti e sessioni
  nutrition: NutritionState, // Calorie e nutrizione
  progress: ProgressState,   // Progressi e misurazioni
  chat: ChatState           // Chat AI e messaggi
}
```

### Servizi Principali
- **AuthService**: Autenticazione mock
- **BodyScanService**: TensorFlow.js + PoseNet
- **WorkoutService**: Generazione AI allenamenti
- **NutritionService**: Database alimentare
- **AIService**: Chat bot intelligente
- **FitnessIntegrationService**: Apple Health/Google Fit

### Componenti UI
- **CircularProgress**: Progress bars circolari
- **LinearGradient**: Sfondi sfumati
- **Charts**: Grafici nutrizione e progressi
- **Camera**: Scansione corporea
- **Animations**: Transizioni fluide

## 🧪 **Testing e Debug**

### Comandi Utili
```bash
# Pulizia cache
npm run clean

# Lint e correzioni
npm run lint:fix

# Test con coverage
npm run test:coverage

# Build release
npm run build:android  # Android
npm run build:ios      # iOS
```

### Debug Tips
1. **Metro Issues**: `npm start -- --reset-cache`
2. **iOS Build**: Verifica CocoaPods aggiornati
3. **Android Build**: Controlla Android SDK
4. **Redux DevTools**: Usa Flipper per debug state

## 📱 **Funzionalità Avanzate**

### Machine Learning
- **PoseNet**: Rilevamento pose corporee
- **Body Composition**: Stima composizione corporea
- **Workout AI**: Algoritmi personalizzazione
- **Chat NLP**: Comprensione linguaggio naturale

### Integrazioni
- **Apple Health**: Sincronizzazione dati salute
- **Google Fit**: Integrazione Android
- **Wearables**: Smartwatch e fitness tracker
- **Camera**: Scansione 3D avanzata

### Privacy & Security
- **Local Processing**: Scansioni processate localmente
- **Encrypted Storage**: Dati sensibili crittografati
- **GDPR Compliance**: Rispetto normative privacy
- **Anonymous Analytics**: Dati aggregati anonimi

## 🚨 **Troubleshooting**

### Errori Comuni

**1. Metro bundler non si avvia**
```bash
npx react-native start --reset-cache
```

**2. iOS build fallisce**
```bash
cd ios && pod install --repo-update && cd ..
```

**3. Android build fallisce**
```bash
cd android && ./gradlew clean && cd ..
```

**4. TensorFlow.js errori**
```bash
# Verifica compatibilità versioni
npm ls @tensorflow/tfjs
```

**5. Camera permissions**
- iOS: Controlla Info.plist
- Android: Verifica AndroidManifest.xml

### Performance Tips
1. **Abilitare Hermes** (Android)
2. **Ottimizzare immagini** (WebP format)
3. **Lazy loading** per componenti pesanti
4. **Memoization** per calcoli complessi
5. **Bundle splitting** per ridurre dimensioni

## 📈 **Roadmap Features**

### Versione 1.1
- [ ] Notifiche push personalizzate
- [ ] Export dati PDF/CSV
- [ ] Modalità dark theme
- [ ] Supporto lingue multiple

### Versione 1.2
- [ ] Social features e challenges
- [ ] Marketplace allenamenti community
- [ ] Integration con più wearables
- [ ] Video tutorial esercizi

### Versione 2.0
- [ ] Realtà aumentata form checking
- [ ] Personal trainer virtuale
- [ ] Analisi biomeccanica avanzata
- [ ] AI coach conversazionale

## 💡 **Tips per Sviluppatori**

### Best Practices
1. **TypeScript**: Usa tipizzazione forte
2. **Redux**: Mantieni state immutable
3. **Components**: Riutilizza componenti UI
4. **Performance**: Usa React.memo e useMemo
5. **Testing**: Scrivi test per logica critica

### Code Organization
```
src/
├── components/    # Componenti riutilizzabili
├── screens/       # Schermate principali  
├── services/      # Business logic
├── store/         # Redux store e slices
├── types/         # TypeScript definitions
└── utils/         # Helper functions
```

### Git Workflow
1. **Feature branches**: `feature/body-scanner`
2. **Conventional commits**: `feat: add body scanner`
3. **PR reviews**: Code review obbligatorio
4. **CI/CD**: Automated testing e deployment

---

**Buon sviluppo con BodyCraft AI! 🎉**

Per domande o supporto: `support@bodycraft.ai`