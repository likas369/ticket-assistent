<script setup lang="ts">
import type { Ergebnis } from "~/types/ticket";

const props = defineProps(["ergebnis"]);

console.log(props.ergebnis);
</script>

<template>
  <v-card>
    <v-card-title>Ergebnis </v-card-title>
    <v-card-text> Dies ist ein Platzhalter. </v-card-text>
  </v-card>
</template>
