<script setup lang="ts">
import AttributesCategory from '@/components/AttributesCategory.vue'

export interface AttributesState {
  mental: { intelligence: number; wits: number; resolve: number }
  physical: { strength: number; dexterity: number; stamina: number }
  social: { presence: number; manipulation: number; composure: number }
}

const ATTRIBUTE_MIN = 1
const ATTRIBUTE_MAX = 5

const MENTAL_TRAITS = [
  { key: 'intelligence', label: 'Intelligence' },
  { key: 'wits', label: 'Wits' },
  { key: 'resolve', label: 'Resolve' },
] as const

const PHYSICAL_TRAITS = [
  { key: 'strength', label: 'Strength' },
  { key: 'dexterity', label: 'Dexterity' },
  { key: 'stamina', label: 'Stamina' },
] as const

const SOCIAL_TRAITS = [
  { key: 'presence', label: 'Presence' },
  { key: 'manipulation', label: 'Manipulation' },
  { key: 'composure', label: 'Composure' },
] as const

defineProps<{
  attributes: AttributesState
}>()
</script>

<template>
  <form class="attributes-form" aria-label="Attributes">
    <AttributesCategory
      title="Mental"
      :category="attributes.mental"
      :traits="MENTAL_TRAITS"
      :min="ATTRIBUTE_MIN"
      :max="ATTRIBUTE_MAX"
    />
    <AttributesCategory
      title="Physical"
      :category="attributes.physical"
      :traits="PHYSICAL_TRAITS"
      :min="ATTRIBUTE_MIN"
      :max="ATTRIBUTE_MAX"
    />
    <AttributesCategory
      title="Social"
      :category="attributes.social"
      :traits="SOCIAL_TRAITS"
      :min="ATTRIBUTE_MIN"
      :max="ATTRIBUTE_MAX"
    />
  </form>
</template>

<style scoped>
.attributes-form {
  display: flex;
  flex-direction: row;
  gap: 1.5rem;
}
</style>
