<script setup lang="ts">
import { computed, reactive } from 'vue'
import CodInputDots from './components/CodInputDots.vue'
import { MaterialCharacter } from './models/base-character'

const character = new MaterialCharacter()
</script>

<template>
  <div class="attributes-column">
    <div class="attribute-field">
      <label class="attribute-label">Strength</label>
      <CodInputDots v-model="" />
    </div>
  </div>
  <div class="attributes-column"></div>
  <div class="attributes-column"></div>
</template>

<style scoped></style>
