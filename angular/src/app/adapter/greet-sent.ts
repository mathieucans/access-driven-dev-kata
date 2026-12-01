import { Entry } from '../domain/entry'

export interface GreetSent {
  entries: Entry[]
  message: string
}
