import type { Entry } from './entry'

export interface SendGreeting {
  storeEntry(entry: Entry): Promise<void>
  listEntries(): Promise<Entry[]>
  sendGreet(entries: Entry[]): Promise<void>
}
