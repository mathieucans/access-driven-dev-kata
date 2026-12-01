import { SendGreetingSimulator } from './adapter/send-greeting.simulator'

interface AppProps {
  sendGreeting: SendGreetingSimulator
}

function App({ sendGreeting }: AppProps) {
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
        <tbody></tbody>
      </table>
    </>
  )
}

export default App
