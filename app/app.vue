<script setup lang="ts">
const { $aiModel } = useNuxtApp();
const antwort = ref("");

async function testen() {
  const result = await $aiModel.generateContent(
    "Sag in einem Satz Hallo auf Deutsch.",
  );
  antwort.value = result.response.text();
}
</script>

<template>
  <v-app>
    <v-main class="pa-6">
      <v-btn color="primary" @click="testen">Gemini testen</v-btn>
      <p class="mt-4">{{ antwort }}</p>
    </v-main>
  </v-app>
</template>
