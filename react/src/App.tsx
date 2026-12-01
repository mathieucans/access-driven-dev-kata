import { SendGreetingSimulator } from './adapter/send-greeting.simulator'

interface AppProps {
  sendGreeting: SendGreetingSimulator
}

function App({ sendGreeting }: AppProps) {
  return <h1>Greeting App</h1>
}

export default App
