// ==========================================
// ÖLANDSSPELET - KONFIGURATION AV KODER OCH SVAR
// ==========================================
// Här kan du enkelt ändra de 3 siffrorna som spelet låser upp efter respektive kedja,
// samt eventuella svar eller inställningar.

const GAME_CONFIG = {
  // De tre slutsiffrorna (kan ändras till vilka siffror du vill, 0-9)
  secretDigits: {
    chain1: "7", // Siffra efter Kedja 1 (Stugan & Trädgården)
    chain2: "4", // Siffra efter Kedja 2 (Utflykten norrut)
    chain3: "9"  // Siffra efter Kedja 3 (Kvällsmaten & Kroppkakorna)
  },
  
  // Tidsgränser och inställningar (i sekunder eller antal)
  settings: {
    kurragommaTime: 25,
    kroppkakeQuestionsRequired: 20
  }
};
