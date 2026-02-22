<script setup lang="ts">
import { reactive } from 'vue'
import AttributesForm from '@/components/AttributesForm.vue'

const state = reactive({
  attributes: {
    mental: { intelligence: 1, wits: 1, resolve: 1 },
    physical: { strength: 1, dexterity: 1, stamina: 1 },
    social: { presence: 1, manipulation: 1, composure: 1 },
  },
})
</script>

<template>
  <AttributesForm :attributes="state.attributes" />
</template>

<style scoped></style>
