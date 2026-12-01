<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from 'vue'
import type { Entry } from './domain/entry'
import type { SendGreetingSimulator } from './adapter/send-greeting.simulator'

const props = defineProps<{
  sendGreeting: SendGreetingSimulator
}>()

const entries = ref<Entry[]>([])
const addPeopleDialog = useTemplateRef('addPeopleDialog')

onMounted(async () => {
  entries.value = await props.sendGreeting.listEntries()
})

function openAddPeopleDialog() {
  addPeopleDialog.value?.showModal()
}

function closeAddPeopleDialog() {
  addPeopleDialog.value?.close()
}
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

  <button type="button" @click="openAddPeopleDialog">Add people</button>

  <dialog ref="addPeopleDialog" aria-labelledby="add-people-dialog-title">
    <h1 id="add-people-dialog-title">Add people to address book</h1>
    <button type="button" @click="closeAddPeopleDialog">Cancel</button>
  </dialog>
</template>

<style scoped></style>
