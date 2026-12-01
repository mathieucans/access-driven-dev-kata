import { Entry } from '../domain/entry'
import { GreetSent } from './greet-sent'
import { SendGreeting } from '../domain/send-greeting'

export class SendGreetingSimulator implements SendGreeting {
  private entries: Entry[] = []
  private sentGreets: GreetSent[] = []

  async storeEntry(entry: Entry): Promise<void> {
    this.entries.push(entry)
  }

  async listEntries(): Promise<Entry[]> {
    return this.entries
  }

  async sendGreet(entries: Entry[]): Promise<void> {
    this.sentGreets.push({ entries, message: '' })
  }

  greetsSent(): GreetSent[] {
    return this.sentGreets
  }
}
