<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Entry } from './domain/entry'
import type { SendGreetingSimulator } from './adapter/send-greeting.simulator'

const props = defineProps<{
  sendGreeting: SendGreetingSimulator
}>()

const entries = ref<Entry[]>([])

onMounted(async () => {
  entries.value = await props.sendGreeting.listEntries()
})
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
    <tbody>
      <tr v-for="entry in entries" :key="entry.email">
        <td>{{ entry.firstName }}</td>
        <td>{{ entry.lastName }}</td>
        <td>{{ entry.email }}</td>
        <td></td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped></style>
