<script setup lang="ts">
import type { Ergebnis } from "~/types/ticket";

const { $aiModel } = useNuxtApp();
const TESTMODUS = false;
const FIRMA = "Helpdesk";

const anfrage = ref("");
const ergebnis = ref<Ergebnis | null>(null);
const laden = ref(false);
const fehler = ref("");

async function analysieren() {
  laden.value = true;
  fehler.value = "";
  ergebnis.value = null;
  try {
    if (TESTMODUS) {
      await warten(1000);
      ergebnis.value = {
        kategorie: "Login-Problem",
        prioritaet: "hoch",
        antwortentwurf:
          "Hallo, danke für Ihre Nachricht. Wir prüfen Ihren Zugang und melden uns in Kürze.",
      };
      return;
    }
    const maxVersuche = 3;

    for (let versuch = 0; versuch < maxVersuche; versuch++) {
      try {
        const result = await $aiModel.generateContent(anfrage.value);
        ergebnis.value = JSON.parse(result.response.text()) as Ergebnis;
        break;
      } catch (error) {
        const istLetzterVersuch = versuch === maxVersuche - 1;

        if (!istFehler503(error) || istLetzterVersuch) {
          throw error;
        }

        await warten(1000 * 2 ** versuch);
      }
    }
  } catch (e) {
    const text = e instanceof Error ? e.message : String(e);
    if (text.includes("[429")) {
      fehler.value =
        "Die KI ist gerade ausgelastet oder das Tageslimit ist erreicht. Bitte versuchen Sie es in ein paar Minuten erneut.";
    } else if (text.includes("[503")) {
      fehler.value =
        "Google ist gerade überlastet. Bitte versuchen Sie es in ein paar Sekunden erneut.";
    } else {
      fehler.value =
        "Die Analyse hat leider nicht geklappt. Bitte versuchen Sie es später erneut.";
    }
  } finally {
    laden.value = false;
  }
}
function leeren() {
  anfrage.value = "";
  ergebnis.value = null;
  fehler.value = "";
}
function warten(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function istFehler503(error: unknown): boolean {
  const text = error instanceof Error ? error.message : String(error);
  return text.includes("[503");
}
</script>

<template>
  <v-app>
    <v-app-bar color="primary" flat>
      <v-app-bar-title
        >{{ FIRMA }}
        <v-chip size="small" variant="outlined" class="ml-2">Demo</v-chip>
      </v-app-bar-title>
    </v-app-bar>
    <v-main>
      <v-container class="text-center pt-12" max-width="720px">
        <h1 class="text-h4 font-weight-bold">Wie können wir Ihnen helfen?</h1>
        <p class="text-body-1 text-medium-emphasis mt-2">
          Schildern Sie uns Ihr Anliegen. Unser KI-Assistent ordnet Ihre Anfrage
          ein und leitet sie an das passende Support-Team weiter.
        </p>
      </v-container>

      <v-container class="pt-4 pb-10" style="max-width: 720px">
        <v-card class="pa-4" elevation="4" rounded="lg">
          <v-card-title>Ihre Anfrage</v-card-title>
          <v-card-subtitle>
            Je genauer Sie Ihr Problem beschreiben, desto schneller können wir
            helfen.
          </v-card-subtitle>
          <v-card-text>
            <v-textarea
              v-model="anfrage"
              label="Ihre Nachricht"
              clearable
              auto-grow
              no-resize
              rows="3"
              @click:clear="leeren"
            />
            <v-btn
              block
              color="primary"
              :disabled="!anfrage.trim()"
              :loading="laden"
              @click="analysieren"
            >
              Anfrage senden
            </v-btn>
          </v-card-text>
        </v-card>

        <v-alert v-if="fehler" type="error" variant="tonal" class="mt-6">
          {{ fehler }}
        </v-alert>
        <ErgebnisKarte v-if="ergebnis" class="mt-6" :ergebnis="ergebnis" />
      </v-container>
    </v-main>
    <v-footer
      color="background"
      class="justify-center text-caption text-medium-emphasis py-6"
    >
      Demo-Projekt von Lisa Kasmenis ·
      <a
        href="https://github.com/likas369/ticket-assistent"
        target="_blank"
        rel="noopener"
        class="text-info ml-1"
      >
        Code auf GitHub
      </a>
    </v-footer>
  </v-app>
</template>
