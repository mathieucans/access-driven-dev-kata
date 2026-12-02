import userEvent from '@testing-library/user-event/dist/cjs/index.js'
import { within } from '@testing-library/react'

export class AddPeopleDialogPage {
  constructor(public element: HTMLElement) {}

  async clickCancel() {
    await userEvent.click(within(this.element).getByRole('button', { name: 'Cancel' }))
  }

  async fillFirstName(name: string) {
    await userEvent.type(within(this.element).getByLabelText('First name'), name)
  }

  async fillLastName(name: string) {
    await userEvent.type(within(this.element).getByLabelText('Last name'), name)
  }

  async fillEmail(email: string) {
    await userEvent.type(within(this.element).getByLabelText('Email'), email)
  }

  async clickOk() {
    await userEvent.click(within(this.element).getByRole('button', { name: 'Ok' }))
  }
}
