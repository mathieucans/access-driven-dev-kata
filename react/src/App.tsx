import { useEffect, useState } from 'react'
import { Entry } from './domain/entry'
import { SendGreetingSimulator } from './adapter/send-greeting.simulator'

interface AppProps {
  sendGreeting: SendGreetingSimulator
}

function App({ sendGreeting }: AppProps) {
  const [entries, setEntries] = useState<Entry[]>([])

  useEffect(() => {
    sendGreeting.listEntries().then(setEntries)
  }, [sendGreeting])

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
    </>
  )
}

export default App
