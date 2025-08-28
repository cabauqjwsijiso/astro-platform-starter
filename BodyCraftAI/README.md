# BodyCraft AI 🏋️‍♂️

**L'app mobile React Native che combina scansione corporea 3D, allenamenti personalizzati AI e tracciamento nutrizionale intelligente.**

## 🌟 Caratteristiche Principali

### 📸 Scansione Corporea 3D
- **Analisi avanzata**: Utilizza TensorFlow.js per l'analisi della composizione corporea
- **Rilevamento automatico**: Percentuale di massa muscolare e distribuzione del grasso
- **Identificazione debolezze**: Individua punti deboli muscolari e asimmetrie corporee
- **Calcolo metabolismo**: Stima precisa del metabolismo basale (BMR)

### 🤖 Generatore di Allenamenti AI
- **Esercizi a corpo libero**: Focus su movimenti funzionali senza attrezzature
- **Personalizzazione intelligente**: Basata su scansione corporea, livello fitness e obiettivi
- **Progressione adattiva**: Difficoltà che si adatta ai tuoi miglioramenti
- **Varianti multiple**: Diverse opzioni per ogni livello di fitness

### 📊 Tracciamento Calorie e Nutrizione
- **Calcolo metabolismo**: Basato sulla composizione corporea reale
- **Database alimentari**: Ampio database con macro e micronutrienti
- **Obiettivi personalizzati**: Calorie e macro calcolati sui tuoi dati corporei
- **Analisi nutrizionale**: Consigli basati sulla tua composizione corporea

### 💬 Chat AI Personalizzata
- **Assistente fitness**: Consigli su allenamento, nutrizione e motivazione
- **Contesto intelligente**: Utilizza i tuoi dati per risposte personalizzate
- **Supporto 24/7**: Sempre disponibile per domande e motivazione
- **Categorie specializzate**: Workout, nutrizione, motivazione e generale

### 📈 Monitoraggio Progressi
- **Storico completo**: Tracciamento di peso, composizione corporea e misure
- **Analisi trend**: Identificazione di pattern e progressi
- **Sistema achievement**: Riconoscimenti per motivare la costanza
- **Report periodici**: Riassunti settimanali e mensili

## 🛠️ Stack Tecnologico

### Frontend
- **React Native**: Framework mobile cross-platform
- **TypeScript**: Tipizzazione statica per maggiore affidabilità
- **Redux Toolkit**: Gestione dello stato centralizzata
- **React Native Reanimated**: Animazioni fluide e performanti

### AI & Machine Learning
- **TensorFlow.js**: Analisi della composizione corporea
- **PoseNet**: Rilevamento pose per scansione corporea
- **Custom ML Models**: Modelli personalizzati per analisi fitness

### Backend & Database
- **Firebase**: Backend-as-a-Service per autenticazione e database
- **Firestore**: Database NoSQL per dati utente
- **Firebase Storage**: Archiviazione foto e dati scansione

### Librerie Specializzate
- **React Native Vision Camera**: Accesso camera per scansione
- **React Native Chart Kit**: Grafici e visualizzazioni
- **React Native Linear Gradient**: Interfaccia moderna
- **React Native SVG**: Grafici vettoriali personalizzati

## 🚀 Installazione e Setup

### Prerequisiti
```bash
# Node.js (versione 16 o superiore)
node --version

# React Native CLI
npm install -g @react-native-community/cli

# iOS (solo macOS)
xcode-select --install
pod --version

# Android
# Installa Android Studio e configura SDK
```

### Installazione
```bash
# Clona il repository
git clone https://github.com/your-username/bodycraft-ai.git
cd bodycraft-ai

# Installa dipendenze
npm install

# iOS - Installa pods
cd ios && pod install && cd ..

# Avvia Metro bundler
npm start

# Avvia su iOS
npm run ios

# Avvia su Android
npm run android
```

## 📱 Utilizzo dell'App

### 1. **Login Demo**
- Email: `demo@bodycraft.ai`
- Password: `demo123`

### 2. **Scansione Corporea**
- Tocca "Body Scan" nella home
- Segui le istruzioni per le 3 pose (fronte, lato, dietro)
- Attendi l'analisi AI dei risultati

### 3. **Generazione Allenamento**
- Seleziona obiettivi fitness
- Imposta durata desiderata
- Scegli livello di difficoltà
- L'AI genererà un workout personalizzato

### 4. **Tracciamento Nutrizione**
- Registra pasti e calorie
- Monitora macro e micronutrienti
- Visualizza progressi giornalieri

### 5. **Chat AI**
- Fai domande su fitness e nutrizione
- Ricevi consigli personalizzati
- Ottieni motivazione quando serve

## 🏗️ Architettura del Progetto

```
src/
├── components/           # Componenti React riutilizzabili
│   ├── BodyScanner/     # Componenti per scansione corporea
│   ├── WorkoutGenerator/ # Generatore allenamenti
│   ├── CalorieTracker/  # Tracciamento nutrizione
│   ├── Chat/            # Chat AI
│   └── UI/              # Componenti UI generici
├── screens/             # Schermate principali
│   ├── Home/            # Dashboard principale
│   ├── Scanner/         # Scansione corporea
│   ├── Workout/         # Allenamenti
│   ├── Nutrition/       # Nutrizione
│   └── Profile/         # Profilo utente
├── services/            # Servizi e API
│   ├── AuthService.ts   # Autenticazione
│   ├── BodyScanService.ts # Scansione corporea
│   ├── WorkoutService.ts # Allenamenti
│   ├── NutritionService.ts # Nutrizione
│   └── AIService.ts     # Chat AI
├── store/               # Redux store
│   └── slices/          # Redux slices
├── types/               # Definizioni TypeScript
└── utils/               # Utilità e helper
```

## 🤖 Funzionalità AI

### Scansione Corporea
- **PoseNet Integration**: Rilevamento keypoints corporei
- **Composizione Corporea**: Stima massa muscolare e grasso
- **Analisi Posturale**: Identificazione asimmetrie
- **BMR Calculation**: Calcolo metabolismo personalizzato

### Generazione Allenamenti
- **Algoritmo Personalizzazione**: Basato su scan, obiettivi e livello
- **Progressione Intelligente**: Adattamento automatico difficoltà
- **Variety Engine**: Prevenzione monotonia con variazioni
- **Recovery Optimization**: Bilanciamento carico e recupero

### Chat AI
- **Natural Language Processing**: Comprensione domande naturali
- **Context Awareness**: Utilizza dati utente per risposte personalizzate
- **Multi-Category Support**: Specializzazione per diversi argomenti
- **Sentiment Analysis**: Adattamento tono basato su umore utente

## 📊 Database e Dati

### Struttura Dati Utente
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  age: number;
  height: number; // cm
  weight: number; // kg
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goals: FitnessGoal[];
}
```

### Risultati Scansione
```typescript
interface BodyScanResult {
  muscleMassPercentage: number;
  bodyFatPercentage: number;
  bodyFatDistribution: BodyFatDistribution;
  muscleWeaknesses: MuscleWeakness[];
  bodyAsymmetries: BodyAsymmetry[];
  bmr: number;
}
```

## 🔐 Privacy e Sicurezza

- **Crittografia End-to-End**: Tutti i dati sensibili sono crittografati
- **GDPR Compliant**: Rispetto delle normative europee sulla privacy
- **Local Processing**: Scansione corporea processata localmente
- **Anonimizzazione**: Dati aggregati per miglioramento AI

## 🚀 Roadmap Future

### Versione 2.0
- [ ] Integrazione Apple Health / Google Fit
- [ ] Smartwatch companion app
- [ ] Social features e challenges
- [ ] Realtà aumentata per form checking

### Versione 3.0
- [ ] Personal trainer virtuale con AR
- [ ] Marketplace allenamenti community
- [ ] Integrazione dispositivi IoT
- [ ] Analisi avanzata biomeccanica

## 🤝 Contribuire

1. Fork del progetto
2. Crea feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit modifiche (`git commit -m 'Add AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Apri Pull Request

## 📄 Licenza

Distribuito sotto licenza MIT. Vedi `LICENSE` per maggiori informazioni.

## 👥 Team

- **AI/ML Engineer**: Sviluppo algoritmi scansione e personalizzazione
- **Mobile Developer**: Implementazione React Native e UI/UX
- **Backend Developer**: Architettura Firebase e API
- **Fitness Expert**: Validazione scientifica allenamenti

## 📞 Supporto

- **Email**: support@bodycraft.ai
- **Discord**: [BodyCraft Community](https://discord.gg/bodycraft)
- **Documentazione**: [docs.bodycraft.ai](https://docs.bodycraft.ai)

---

**BodyCraft AI** - Trasforma il tuo corpo con l'intelligenza artificiale 🚀