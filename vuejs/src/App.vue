<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from 'vue'
import type { Entry } from './domain/entry'
import type { SendGreetingSimulator } from './adapter/send-greeting.simulator'

const props = defineProps<{
  sendGreeting: SendGreetingSimulator
}>()

const entries = ref<Entry[]>([])
const addPeopleDialog = useTemplateRef('addPeopleDialog')
const newEntry = ref<Entry>({ firstName: '', lastName: '', email: '' })
const selectedEmails = ref<Set<string>>(new Set())

onMounted(async () => {
  entries.value = await props.sendGreeting.listEntries()
})

function openAddPeopleDialog() {
  addPeopleDialog.value?.showModal()
}

function closeAddPeopleDialog() {
  addPeopleDialog.value?.close()
}

async function addEntry() {
  await props.sendGreeting.storeEntry(newEntry.value)
  entries.value = await props.sendGreeting.listEntries()
  newEntry.value = { firstName: '', lastName: '', email: '' }
  closeAddPeopleDialog()
}

function toggleSelection(entry: Entry) {
  const next = new Set(selectedEmails.value)
  if (next.has(entry.email)) {
    next.delete(entry.email)
  } else {
    next.add(entry.email)
  }
  selectedEmails.value = next
}

async function sendGreet() {
  const selectedEntries = entries.value.filter((entry) => selectedEmails.value.has(entry.email))
  await props.sendGreeting.sendGreet(selectedEntries)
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
        <td>
          <input
            type="checkbox"
            :aria-label="`Select ${entry.firstName} ${entry.lastName}`"
            :checked="selectedEmails.has(entry.email)"
            @change="toggleSelection(entry)"
          />
        </td>
      </tr>
    </tbody>
  </table>

  <button type="button" @click="sendGreet">Send</button>

  <button type="button" @click="openAddPeopleDialog">Add people</button>

  <dialog ref="addPeopleDialog" aria-labelledby="add-people-dialog-title">
    <h1 id="add-people-dialog-title">Add people to address book</h1>
    <form @submit.prevent="addEntry">
      <div>
        <label for="first-name">First name</label>
        <input id="first-name" type="text" v-model="newEntry.firstName" />
      </div>
      <div>
        <label for="last-name">Last name</label>
        <input id="last-name" type="text" v-model="newEntry.lastName" />
      </div>
      <div>
        <label for="email">Email</label>
        <input id="email" type="email" v-model="newEntry.email" />
      </div>
      <button type="submit">Ok</button>
      <button type="button" @click="closeAddPeopleDialog">Cancel</button>
    </form>
  </dialog>
</template>

<style scoped></style>
