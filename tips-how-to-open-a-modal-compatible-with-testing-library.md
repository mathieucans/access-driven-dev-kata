# How to open a modal compatible with Testing Library

Applies to any framework (Angular, Vue, React, plain JS...).

## You can't open it declaratively

There is no HTML attribute that opens a `<dialog>` as a **modal**. The
`open` attribute alone only renders it as a plain, non-modal, in-flow
element — no backdrop, no top layer, no focus trap, no `Escape` to close.

```html
<!-- This is NOT a modal, whatever framework renders it -->
<dialog open>...</dialog>
```

The only way to get real modal behavior is to call `.showModal()`
**imperatively from code**, once you have a reference to the DOM element —
a `ref`/`ViewChild`/template ref depending on your framework — typically
from a click handler:

```ts
dialogRef.nativeElement.showModal() // Angular (ViewChild)
dialogRef.value.showModal()         // Vue (ref) / vanilla
dialogRef.current.showModal()       // React (useRef)
```

## Problem in tests

jsdom (used by Testing Library under Vitest, Jest, Karma...) does not
implement `HTMLDialogElement.showModal()` / `.close()`. Calling
`showModal()` in a component under test throws:

```
TypeError: dialog.showModal is not a function
```

## Fix: polyfill in your test setup

Add this once to your global test setup file (e.g. `test-setup.ts`,
`vitest.setup.ts`, `jest.setup.ts`...):

```ts
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    this.removeAttribute('open')
  }
}
```

This only toggles the `open` attribute, which is enough for
`getByRole('dialog', ...)` queries to find it.

## What this does NOT give you

The polyfill does not emulate real modal behavior:
- no focus trap
- no `Escape` to close
- no top layer / inert background

Keep using the native `<dialog>` + `showModal()` in your component code —
real browsers handle all of this for you. Just don't expect your unit tests
to verify it. Check focus trapping, `Escape`, and screen reader behavior
manually (or with an e2e test running in a real browser engine).
