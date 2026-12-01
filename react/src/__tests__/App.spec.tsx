import { render, screen } from '@testing-library/react'
import App from '../App'
import { SendGreetingSimulator } from '../adapter/send-greeting.simulator'

describe('App', () => {
  let simulator: SendGreetingSimulator

  beforeEach(() => {
    simulator = new SendGreetingSimulator()
  })

  it('should have a title with the text "Greeting App"', async () => {
    render(<App sendGreeting={simulator} />)
    expect(await screen.findByRole('heading', { name: 'Greeting App' })).toBeInTheDocument()
  })
})
