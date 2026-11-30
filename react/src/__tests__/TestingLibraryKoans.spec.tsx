// for useful documentation, please refer to https://testing-library.com/docs/queries/about/

import { fireEvent, render, screen, within } from '@testing-library/react'

const __REPLACE_ME__ = 'replace me to make this test pass'

describe('some small exercices to get familliar with testing library', () => {
  beforeEach(() => {
    render(
      <body>
        <header>
          <button aria-label="Close">X</button>
        </header>
        <h1>Kick start for testing library</h1>

        <h2>make all test pass</h2>

        <label id="search-label">Search</label>
        <input aria-labelledby="search-label" placeholder="Search..." />

        <button>Close</button>
      </body>,
    )
  })

  describe('testing library demo', () => {
    it('access header 1', () =>{
      // try to access bad element to learn feedback
      //screen.getByRole('heading', { level: 1, name: 'demo testing library' })
    })
    it('access multiple elements', () => {
      // try to get multiple element
      //screen.getByRole('button', { name: 'Close'})
      //const elts =  screen.getAllByRole('button', { name: /close/i })
      //expect(elts).toHaveLength(2)
    })
    it('use within', () =>{
      // within (header has role banner inside a body element https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/HTML5.html
      // within(screen.getByRole('banner')).getByRole('button', { name: 'Close' })
    })
    it('event example', () => {
      const button = within(screen.getByRole('banner')).getByRole('button', { name: 'Close' })
      fireEvent.click(button)
    })
    it('access with label', () => {
      const searchInputByLabel = screen.getByLabelText('Search')
      const searchInputByRole = screen.getByRole('textbox', {name: 'Search'})

      fireEvent.change(searchInputByLabel, { target: { value: 'hello world' } })
      expect(searchInputByRole).toHaveValue('hello world')
    })
  })

  describe('getByRole', () => {

    it('works with html role and accessible text', () => {
      const element = screen.getByRole('heading', { level: 1, name: __REPLACE_ME__ })
      expect(element).toBeVisible()
    })

    it('fails with exception when element is not found', async () => {
      expect(() =>
        // Modify options to not find the element and make this test pass
        screen.getByRole('heading', {
          level: 2,
          name: 'make all test pass',
        }),
      ).toThrow()
    })

    it('fails when more than one element is found', async () => {
      let exception : Error | undefined = undefined
      try {
        screen.getByRole(__REPLACE_ME__, { name: 'close' })
      } catch (e) {
        exception = e as Error
      }
      expect(exception?.message).toContain(
        `Unable to find an accessible element with the role \"button\" and name \"close\"`,
      )
    })
  })
})
