import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import { SendGreetingSimulator } from './adapter/send-greeting.simulator'

const sendGreeting = new SendGreetingSimulator()

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <BrowserRouter>
      <App sendGreeting={sendGreeting} />
    </BrowserRouter>
  </StrictMode>,
)
