<script setup lang="ts">
import type { Ergebnis } from "~/types/ticket";

const { $aiModel } = useNuxtApp();
const TESTMODUS = false;

const anfrage = ref("");
const ergebnis = ref<Ergebnis | null>(null);
const laden = ref(false);
const fehler = ref("");

async function analysieren() {
  laden.value = true;
  try {
    if (TESTMODUS) {
      await new Promise<void>((resolve) => setTimeout(resolve, 1000));
      ergebnis.value = {
        kategorie: "Login-Problem",
        prioritaet: "hoch",
        antwortentwurf:
          "Hallo, danke für Ihre Nachricht. Wir prüfen Ihren Zugang und melden uns in Kürze.",
      };
      return;
    }
    const result = await $aiModel.generateContent(anfrage.value);
    ergebnis.value = JSON.parse(result.response.text()) as Ergebnis;
  } finally {
    laden.value = false;
  }
}
function leeren() {
  anfrage.value = "";
  ergebnis.value = null;
  fehler.value = "";
}
</script>

<template>
  <v-app>
    <v-main class="pa-6">
      <v-textarea
        v-model="anfrage"
        label="Deine Support-Anfrage"
        clearable
        @click:clear="leeren"
      />
      <v-btn
        color="primary"
        :disabled="!anfrage.trim()"
        :loading="laden"
        @click="analysieren"
      >
        Analysieren
      </v-btn>
      <ErgebnisKarte v-if="ergebnis" class="mt-6" :ergebnis="ergebnis" />
    </v-main>
  </v-app>
</template>
