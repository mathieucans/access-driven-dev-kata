<script setup lang="ts">
import type { SendGreetingSimulator } from './adapter/send-greeting.simulator'

defineProps<{
  sendGreeting: SendGreetingSimulator
}>()
</script>

<template>
  <h1>Greeting App</h1>
  <table aria-label="Address Book entries">
    <thead>
      <tr>
        <th>First name</th>
        <th>Last name</th>
        <th>Email</th>
        <th>Selected</th>
      </tr>
    </thead>
    <tbody></tbody>
  </table>
</template>

<style scoped></style>
