import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Entry } from './domain/entry'
import { SendGreetingSimulator } from './adapter/send-greeting.simulator'

interface AppProps {
  sendGreeting: SendGreetingSimulator
}

function App({ sendGreeting }: AppProps) {
  const [entries, setEntries] = useState<Entry[]>([])
  const [newEntry, setNewEntry] = useState<Entry>({ firstName: '', lastName: '', email: '' })
  const [selectedEmails, setSelectedEmails] = useState<Set<string>>(new Set())
  const addPeopleDialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    sendGreeting.listEntries().then(setEntries)
  }, [sendGreeting])

  function openAddPeopleDialog() {
    addPeopleDialogRef.current?.showModal()
  }

  function closeAddPeopleDialog() {
    addPeopleDialogRef.current?.close()
  }

  async function addEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    await sendGreeting.storeEntry(newEntry)
    setEntries(await sendGreeting.listEntries())
    setNewEntry({ firstName: '', lastName: '', email: '' })
    closeAddPeopleDialog()
  }

  function toggleSelection(entry: Entry) {
    setSelectedEmails((previous) => {
      const next = new Set(previous)
      if (next.has(entry.email)) {
        next.delete(entry.email)
      } else {
        next.add(entry.email)
      }
      return next
    })
  }

  async function sendGreet() {
    const selectedEntries = entries.filter((entry) => selectedEmails.has(entry.email))
    await sendGreeting.sendGreet(selectedEntries)
  }

  return (
    <>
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
          {entries.map((entry) => (
            <tr key={entry.email}>
              <td>{entry.firstName}</td>
              <td>{entry.lastName}</td>
              <td>{entry.email}</td>
              <td>
                <input
                  type="checkbox"
                  aria-label={`Select ${entry.firstName} ${entry.lastName}`}
                  checked={selectedEmails.has(entry.email)}
                  onChange={() => toggleSelection(entry)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button type="button" onClick={sendGreet}>
        Send
      </button>

      <button type="button" onClick={openAddPeopleDialog}>
        Add people
      </button>

      <dialog ref={addPeopleDialogRef} aria-labelledby="add-people-dialog-title">
        <h1 id="add-people-dialog-title">Add people to address book</h1>
        <form onSubmit={addEntry}>
          <div>
            <label htmlFor="first-name">First name</label>
            <input
              id="first-name"
              type="text"
              value={newEntry.firstName}
              onChange={(e) => setNewEntry({ ...newEntry, firstName: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="last-name">Last name</label>
            <input
              id="last-name"
              type="text"
              value={newEntry.lastName}
              onChange={(e) => setNewEntry({ ...newEntry, lastName: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={newEntry.email}
              onChange={(e) => setNewEntry({ ...newEntry, email: e.target.value })}
            />
          </div>
          <button type="submit">Ok</button>
          <button type="button" onClick={closeAddPeopleDialog}>
            Cancel
          </button>
        </form>
      </dialog>
    </>
  )
}

export default App
