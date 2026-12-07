<script setup lang="ts">
import type { Ergebnis } from "~/types/ticket";

defineProps<{ ergebnis: Ergebnis }>();
</script>

<template>
  <v-card>
    <v-card-title>Ergebnis </v-card-title>
    <v-card-text>
      <p><strong>Kategorie:</strong> {{ ergebnis.kategorie }}</p>
      <p><strong>Priorität:</strong> {{ ergebnis.prioritaet }}</p>
      <p><strong>Antwortenentwurf:</strong> {{ ergebnis.antwortentwurf }}</p>
    </v-card-text>
  </v-card>
</template>
