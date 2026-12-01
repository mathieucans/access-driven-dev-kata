import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/vue'
import '@testing-library/jest-dom/vitest'

afterEach(() => {
  cleanup()
})

// jsdom does not implement <dialog>.showModal()/close() yet, so components relying on
// the native modal dialog API would throw in tests. This minimal polyfill only toggles
// the `open` attribute, which is enough to expose the `dialog` role to testing-library
// queries. It does not emulate focus trapping, Escape handling or the top layer, which
// a real browser provides natively and should be checked manually (e.g. with a screen reader).
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    this.removeAttribute('open')
  }
}
