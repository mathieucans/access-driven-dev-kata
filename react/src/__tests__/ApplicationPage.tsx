import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event/dist/cjs/index.js'

export class ApplicationPage {
  title() {
    return screen.getByRole('heading', { level: 1 })
  }

  addressBookTable() {
    return screen.getByRole('table', { name: 'Address Book entries' })
  }

  addressBookHeaders() {
    return `| ${within(this.addressBookTable())
      .getAllByRole('columnheader')
      .map((h) => h.textContent)
      .join(' | ')} |`
  }

  async addressBookTableRows() {
    await new Promise<void>((r) => setTimeout(r, 0))
    const rows = within(this.addressBookTable()).getAllByRole('row').slice(1)
    const stringRows = rows.map((row) =>
      within(row)
        .getAllByRole('cell')
        .map((cell) => ` ${cell.textContent} `)
        .join('|'),
    )
    return [this.addressBookHeaders()].concat(stringRows.map((r) => `|${r}|`))
  }

  async clickAddPeople() {
    await userEvent.click(screen.getByRole('button', { name: 'Add people' }))
  }

  addPeopleDialog() {
    return screen.getByRole('dialog', { name: 'Add people to address book' })
  }

  async select (name: string) {
    await userEvent.click(await screen.findByRole('checkbox', { name: `Select ${name}` }))

  }

  async clickSend () {
    await userEvent.click(screen.getByRole('button', { name: 'Send' }))
  }
}
