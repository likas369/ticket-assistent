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
</script>

<template>
  <v-card class="pa-4" elevation="4" rounded="lg">
    <v-card-title>Ergebnis</v-card-title>
    <v-card-text>
      <div class="d-flex flex-wrap ga-2 mb-4">
        <v-chip color="info" variant="tonal">
          Kategorie: {{ ergebnis.kategorie }}
        </v-chip>
        <v-chip :color="prioFarbe" variant="flat">
          Priorität: {{ ergebnis.prioritaet }}
        </v-chip>
      </div>
      <p class="text-info mb-1"><strong>Antwortentwurf</strong></p>
      <p>{{ ergebnis.antwortentwurf }}</p>
    </v-card-text>
  </v-card>
</template>
