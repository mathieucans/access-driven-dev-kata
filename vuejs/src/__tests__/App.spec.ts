import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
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

  it('should open a dialog to add people when clicking the "Add people" button', async () => {
    render(App, { props: { sendGreeting: simulator } })

    expect(screen.queryByRole('dialog', { name: 'Add people to address book' })).not.toBeInTheDocument()

    await userEvent.click(await screen.findByRole('button', { name: 'Add people' }))

    expect(screen.getByRole('dialog', { name: 'Add people to address book' })).toBeInTheDocument()
  })

  it('should close the dialog when clicking the cancel button', async () => {
    render(App, { props: { sendGreeting: simulator } })

    await userEvent.click(await screen.findByRole('button', { name: 'Add people' }))
    const dialog = screen.getByRole('dialog', { name: 'Add people to address book' })

    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }))

    expect(screen.queryByRole('dialog', { name: 'Add people to address book' })).not.toBeInTheDocument()
  })

  it('should add a new entry to the table when filling and submitting the form', async () => {
    render(App, { props: { sendGreeting: simulator } })

    await userEvent.click(await screen.findByRole('button', { name: 'Add people' }))
    const dialog = screen.getByRole('dialog', { name: 'Add people to address book' })

    await userEvent.type(within(dialog).getByLabelText('First name'), 'Alice')
    await userEvent.type(within(dialog).getByLabelText('Last name'), 'Martin')
    await userEvent.type(within(dialog).getByLabelText('Email'), 'alice@example.com')

    await userEvent.click(within(dialog).getByRole('button', { name: 'Ok' }))

    expect(screen.getByRole('cell', { name: 'Alice' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'Martin' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'alice@example.com' })).toBeInTheDocument()
  })

  it('should send a greeting only to selected entries', async () => {
    await simulator.storeEntry({ firstName: 'John', lastName: 'Doe', email: 'john@example.com' })
    await simulator.storeEntry({ firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com' })
    await simulator.storeEntry({ firstName: 'Bob', lastName: 'Brown', email: 'bob@example.com' })

    render(App, { props: { sendGreeting: simulator } })

    await userEvent.click(await screen.findByRole('checkbox', { name: 'Select John Doe' }))
    await userEvent.click(screen.getByRole('checkbox', { name: 'Select Jane Smith' }))

    await userEvent.click(screen.getByRole('button', { name: 'Send' }))

    expect(simulator.greetsSent()).toEqual([
      {
        entries: [
          { firstName: 'John', lastName: 'Doe', email: 'john@example.com' },
          { firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com' },
        ],
        message: '',
      },
    ])
  })
})
