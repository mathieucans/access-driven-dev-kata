import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/vue'
import App from '../App.vue'
import { SendGreetingSimulator } from '../adapter/send-greeting.simulator'

describe('App', () => {
  let simulator: SendGreetingSimulator

  beforeEach(() => {
    simulator = new SendGreetingSimulator()
  })

  it('should have a title with the text "Greeting App"', async () => {
    render(App, { props: { sendGreeting: simulator } })
    expect(await screen.findByRole('heading', { name: 'Greeting App' })).toBeInTheDocument()
  })
})
