import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Entry } from './domain/entry'
import { SendGreetingSimulator } from './adapter/send-greeting.simulator'

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  template: `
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
      <tbody>
        @for (entry of entries; track entry.email) {
          <tr>
            <td>{{ entry.firstName }}</td>
            <td>{{ entry.lastName }}</td>
            <td>{{ entry.email }}</td>
            <td>
              <input
                type="checkbox"
                [attr.aria-label]="'Select ' + entry.firstName + ' ' + entry.lastName"
                [checked]="selectedEmails.has(entry.email)"
                (change)="toggleSelection(entry)"
              />
            </td>
          </tr>
        }
      </tbody>
    </table>

    <button type="button" (click)="sendGreet()">Send</button>

    <button type="button" (click)="openAddPeopleDialog()">Add people</button>

    <dialog #addPeopleDialog aria-labelledby="add-people-dialog-title">
      <h1 id="add-people-dialog-title">Add people to address book</h1>
      <form (ngSubmit)="addEntry()">
        <div>
          <label for="first-name">First name</label>
          <input id="first-name" type="text" name="firstName" [(ngModel)]="newEntry.firstName" />
        </div>
        <div>
          <label for="last-name">Last name</label>
          <input id="last-name" type="text" name="lastName" [(ngModel)]="newEntry.lastName" />
        </div>
        <div>
          <label for="email">Email</label>
          <input id="email" type="email" name="email" [(ngModel)]="newEntry.email" />
        </div>
        <button type="submit">Ok</button>
        <button type="button" (click)="closeAddPeopleDialog()">Cancel</button>
      </form>
    </dialog>
  `,
})
export class AppComponent implements OnInit {
  private sendGreeting = inject(SendGreetingSimulator)
  entries: Entry[] = []
  newEntry: Entry = { firstName: '', lastName: '', email: '' }
  selectedEmails = new Set<string>()

  @ViewChild('addPeopleDialog')
  private addPeopleDialog!: ElementRef<HTMLDialogElement>

  async ngOnInit() {
    this.entries = await this.sendGreeting.listEntries()
  }

  openAddPeopleDialog() {
    this.addPeopleDialog.nativeElement.showModal()
  }

  closeAddPeopleDialog() {
    this.addPeopleDialog.nativeElement.close()
  }

  async addEntry() {
    await this.sendGreeting.storeEntry(this.newEntry)
    this.entries = await this.sendGreeting.listEntries()
    this.newEntry = { firstName: '', lastName: '', email: '' }
    this.closeAddPeopleDialog()
  }

  toggleSelection(entry: Entry) {
    if (this.selectedEmails.has(entry.email)) {
      this.selectedEmails.delete(entry.email)
    } else {
      this.selectedEmails.add(entry.email)
    }
  }

  async sendGreet() {
    const selectedEntries = this.entries.filter((entry) => this.selectedEmails.has(entry.email))
    await this.sendGreeting.sendGreet(selectedEntries)
  }
}
