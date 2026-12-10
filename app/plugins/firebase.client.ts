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
      "Du bist ein Support-Assistent. Ordne die Anfrage einer Kategorie zu, " +
      "bewerte die Priorität und schreibe einen kurzen, freundlichen Antwortentwurf " +
      "auf Deutsch in der Sie-Form (höchstens 4 Sätze). Erfinde keine Fakten wie Fristen oder Preise.",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: ergebnisSchema,
    },
  });

  return { provide: { aiModel: model } };
});
