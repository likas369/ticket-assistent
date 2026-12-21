import { initializeApp } from "firebase/app";
import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
} from "firebase/app-check";
import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend,
  Schema,
  ThinkingLevel,
} from "firebase/ai";

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public;

  const app = initializeApp({
    apiKey: config.firebaseApiKey,
    authDomain: config.firebaseAuthDomain,
    projectId: config.firebaseProjectId,
    appId: config.firebaseAppId,
  });

  // Nur lokal: App Check mit Test-Token statt echtem reCAPTCHA
  if (import.meta.dev) {
    // @ts-ignore
    self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
  }

  initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(config.recaptchaSiteKey),
    isTokenAutoRefreshEnabled: true,
  });

  const ai = getAI(app, { backend: new GoogleAIBackend() });
  const ergebnisSchema = Schema.object({
    properties: {
      kategorie: Schema.enumString({
        enum: [
          "Login-Problem",
          "Rechnung",
          "Technischer Fehler",
          "Feature-Wunsch",
          "Sonstiges",
        ],
      }),
      prioritaet: Schema.enumString({ enum: ["niedrig", "mittel", "hoch"] }),
      antwortentwurf: Schema.string(),
    },
  });

  const model = getGenerativeModel(ai, {
    model: config.geminiModel,
    systemInstruction:
      "Du bist ein Support-Assistent. Ordne die Anfrage einer Kategorie zu und bewerte die Priorität. " +
      "Schreibe außerdem eine automatische Eingangsbestätigung an den Kunden, auf Deutsch in der Sie-Form, " +
      "höchstens 4 Sätze, immer in dieser Reihenfolge: " +
      "1. 'Guten Tag, vielen Dank für Ihre Nachricht.' " +
      "2. Ein Satz, der immer mit 'Es tut uns leid, dass' beginnt und das konkrete Problem sachlich benennt. " +
      "3. Immer dieser Satz: 'Unser Support-Team wird sich schnellstmöglich bei Ihnen melden.' " +
      "4. Falls sinnvoll, als letzter Satz ein konkreter Tipp passend zum jeweiligen Problem, nach dem Muster: Bitte [Tipp] Sie in der Zwischenzeit [...]. Wenn es keinen sinnvollen Tipp gibt, lass diesen Satz weg. " +
      "Fordere den Kunden nie auf, sich erneut zu melden. Verwende im Text keine Anführungszeichen. Erfinde keine Fakten wie Fristen oder Preise.",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: ergebnisSchema,
      thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
    },
  });

  return { provide: { aiModel: model } };
});
