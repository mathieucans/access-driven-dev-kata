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

  it('should display a table labelled "Address Book entries"', async () => {
    render(App, { props: { sendGreeting: simulator } })
    expect(await screen.findByRole('table', { name: 'Address Book entries' })).toBeInTheDocument()

    expect(screen.getByRole('columnheader', { name: 'First name' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Last name' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Email' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Selected' })).toBeInTheDocument()
  })

  it('should display entries from the simulator', async () => {
    await simulator.storeEntry({ firstName: 'John', lastName: 'Doe', email: 'john@example.com' })
    await simulator.storeEntry({ firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com' })

    render(App, { props: { sendGreeting: simulator } })

    expect(await screen.findByRole('cell', { name: 'John' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'Doe' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'john@example.com' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'Jane' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'Smith' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'jane@example.com' })).toBeInTheDocument()
  })
})
