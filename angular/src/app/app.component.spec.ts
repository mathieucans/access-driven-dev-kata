import { render } from '@testing-library/angular'
import { AppComponent } from './app.component'
import { SendGreetingSimulator } from './adapter/send-greeting.simulator'
import { AddPeopleDialogPage } from './AddPeopleDialogPage'
import { ApplicationPage } from './ApplicationPage'

describe('AppComponent', () => {
  let simulator: SendGreetingSimulator
  const page = new ApplicationPage()

  beforeEach(() => {
    simulator = new SendGreetingSimulator()
  })

  async function renderApp() {
    const { fixture } = await render(AppComponent, {
      providers: [{ provide: SendGreetingSimulator, useValue: simulator }]
    })
    await fixture.whenStable()
    fixture.detectChanges()
  }

  it('should have a title with the text "Greeting App"', async () => {
    await renderApp()

    expect(page.title()).toHaveTextContent('Greeting App')
  })

  it('should display a table labelled "Address Book entries"', async () => {
    await renderApp()

    expect(page.addressBookTable()).toBeInTheDocument()

    expect(page.addressBookHeaders()).toEqual('| First name | Last name | Email | Selected |')
  })

  it('should display entries from the simulator', async () => {
    await simulator.storeEntry({ firstName: 'John', lastName: 'Doe', email: 'john@example.com' })
    await simulator.storeEntry({ firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com' })

    await renderApp()

    expect(page.addressBookTableRows()).toEqual([
      '| First name | Last name | Email | Selected |',
      '| John | Doe | john@example.com |  |',
      '| Jane | Smith | jane@example.com |  |',
    ])
  })

  it('should open a dialog to add people when clicking the "Add people" button', async () => {
    await renderApp()

    await page.clickAddPeople()

    expect(page.addPeopleDialog()).toBeInTheDocument()
  })

  it('should close the dialog when clicking the cancel button', async () => {
    await renderApp()

    await page.clickAddPeople()
    const dialog = new AddPeopleDialogPage(page.addPeopleDialog())

    await dialog.clickCancel()

    expect(dialog.element).not.toBeVisible()
  })

  it('should add a new entry to the table when filling and submitting the form', async () => {
    await renderApp()

    await page.clickAddPeople()
    const dialog = new AddPeopleDialogPage(page.addPeopleDialog())

    await dialog.fillFirstName('Alice')
    await dialog.fillLastName('Martin')
    await dialog.fillEmail('alice@example.com')

    await dialog.clickOk()

    expect(page.addressBookTableRows()).toEqual([
      '| First name | Last name | Email | Selected |',
      '| Alice | Martin | alice@example.com |  |',
    ])
  })

  it('should send a greeting only to selected entries', async () => {
    await simulator.storeEntry({ firstName: 'John', lastName: 'Doe', email: 'john@example.com' })
    await simulator.storeEntry({ firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com' })
    await simulator.storeEntry({ firstName: 'Bob', lastName: 'Brown', email: 'bob@example.com' })

    await renderApp()

    await page.select('John Doe')
    await page.select('Jane Smith')

    await page.clickSend()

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
