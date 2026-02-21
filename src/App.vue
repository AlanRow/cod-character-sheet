<script setup lang="ts">
import { ref } from 'vue'
import { InputDots } from './components/InputDots'

const value = ref(1)
</script>

<template>
  <InputDots v-model="value" :min="1" :max="5" />
</template>

<style scoped></style>
