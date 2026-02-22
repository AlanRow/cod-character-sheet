<script setup lang="ts">
import TraitInput from '@/components/TraitInput.vue'

export interface TraitDef {
  key: string
  label: string
}

defineProps<{
  title: string
  category: Record<string, number>
  traits: TraitDef[]
  min?: number
  max?: number
}>()
</script>

<template>
  <section class="attributes-category" :aria-labelledby="`category-${title.toLowerCase()}`">
    <h2 :id="`category-${title.toLowerCase()}`" class="attributes-category__title">
      {{ title }}
    </h2>
    <div class="attributes-category__list">
      <TraitInput
        v-for="trait in traits"
        :key="trait.key"
        v-model="category[trait.key]"
        :label="trait.label"
        :min="min"
        :max="max"
      />
    </div>
  </section>
</template>

<style scoped>
.attributes-category {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.attributes-category__title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}

.attributes-category__list {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
</style>
