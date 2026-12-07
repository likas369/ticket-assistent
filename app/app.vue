<script setup lang="ts">
const { $aiModel } = useNuxtApp();
const TESTMODUS = true;
const anfrage = ref("");
const antwort = ref("");
const laden = ref(false);

async function analysieren() {
  laden.value = true;
  try {
    if (TESTMODUS) {
      await new Promise<void>((resolve) => setTimeout(resolve, 1000));
      antwort.value = "Kategorie: Login-Problem, Priorität: hoch";
      return;
    }
    const result = await $aiModel.generateContent(anfrage.value);
    antwort.value = result.response.text();
  } finally {
    laden.value = false;
  }
}
</script>

<template>
  <v-app>
    <v-main class="pa-6">
      <v-textarea v-model="anfrage" label="Deine Support-Anfrage" />
      <v-btn
        color="primary"
        :disabled="!anfrage.trim()"
        :loading="laden"
        @click="analysieren"
      >
        Analysieren
      </v-btn>
      <ErgebnisKarte
        class="mt-6"
        :ergebnis="{
          kategorie: 'Test',
          prioritaet: 'hoch',
          antwortentwurf: 'Hallo!',
        }"
      />
      <p class="mt-4">{{ antwort }}</p>
    </v-main>
  </v-app>
</template>
