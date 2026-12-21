<script setup lang="ts">
import type { Ergebnis } from "~/types/ticket";

const props = defineProps<{ ergebnis: Ergebnis }>();

const farben: Record<string, string> = {
  hoch: "primary",
  mittel: "secondary",
  niedrig: "info",
};
const prioFarbe = computed(
  () => farben[props.ergebnis.prioritaet] ?? "secondary",
);
const ticketNr = Math.floor(10000 + Math.random() * 90000);
</script>

<template>
  <v-card class="pa-4" elevation="4" rounded="lg">
    <v-card-title>Anfrage eingegangen</v-card-title>
    <v-card-text>
      <p class="text-medium-emphasis mb-4">
        Ihre Ticketnummer: <strong>#{{ ticketNr }}</strong>
      </p>

      <p class="mb-6">{{ ergebnis.antwortentwurf }}</p>

      <v-divider class="mb-3" />
      <div
        class="d-flex flex-wrap align-center ga-2 text-caption text-medium-emphasis"
      >
        Demo-Info (sieht ein echter Kunde nicht):
        <v-chip size="small" color="info" variant="tonal">{{
          ergebnis.kategorie
        }}</v-chip>
        <v-chip size="small" :color="prioFarbe" variant="flat"
          >Priorität: {{ ergebnis.prioritaet }}</v-chip
        >
      </div>
    </v-card-text>
  </v-card>
</template>
