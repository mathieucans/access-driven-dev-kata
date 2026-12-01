import { useEffect, useRef, useState } from 'react'
import { Entry } from './domain/entry'
import { SendGreetingSimulator } from './adapter/send-greeting.simulator'

interface AppProps {
  sendGreeting: SendGreetingSimulator
}

function App({ sendGreeting }: AppProps) {
  const [entries, setEntries] = useState<Entry[]>([])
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
              <td></td>
            </tr>
          ))}
        </tbody>
      </table>

      <button type="button" onClick={openAddPeopleDialog}>
        Add people
      </button>

      <dialog ref={addPeopleDialogRef} aria-labelledby="add-people-dialog-title">
        <h1 id="add-people-dialog-title">Add people to address book</h1>
        <button type="button" onClick={closeAddPeopleDialog}>
          Cancel
        </button>
      </dialog>
    </>
  )
}

export default App
