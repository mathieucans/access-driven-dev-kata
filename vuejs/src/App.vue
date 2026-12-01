<script setup lang="ts">
import type { SendGreetingSimulator } from './adapter/send-greeting.simulator'

defineProps<{
  sendGreeting: SendGreetingSimulator
}>()
</script>

<template>
  <h1>Greeting App</h1>
</template>

<style scoped></style>
