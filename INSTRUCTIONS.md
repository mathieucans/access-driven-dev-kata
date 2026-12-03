Guided kata instructions
===

## Application title

- Write a test to check the page contains a title "Greeting App" with getByRole
- Execute the test and check it fails. Pay attention to the failure message.
    - Which feedback is given to you by testing library ?
    - How can you use this feedback to fix your test ?
- Write the code to make the test pass.
- Everything is green, you can commit before moving to the next step.

## Play with testing library query

- Duplicate the title in the component with the same text "Greeting App" and run the test again.
    - Does your test still green ? Why ?
- Rewrite your test using getAll... instead of getBy...
    - Does your test still green ?
    - What is the difference between getBy and getAllBy ?
    - In an accessible point of view : How do you feel with the feedback given when your test fails when more than one matching element is found ?
- Revert your code to have only one title checked by getByRole.

## table and header

- Write a test ensuring a table with the accessible name 'Address Book entries' is displayed.
- Make the test pass.
- Questions :
    - Which strategy do you use to label the table ?
    - Find two other ways to label the table ? What are the pros and cons of each strategy ? (indice : aria-label, aria-labelledby, caption)
- Complete this test to check the table includes the column headers "First name", "Last name", "Email" and "Selected"

## (optional) write send greeting simulator

⏱️ short on time? skip this step by cherry-picking the ready-made simulator: `git cherry-pick d72a8cd`

- Define the domain port `SendGreeting` with `storeEntry`, `listEntries` and `sendGreet`.
- Implement a `SendGreetingSimulator` adapter that keeps entries and sent greetings in memory, to use in tests instead of a real backend.
- Questions :
    - Why implement a simulator instead of mocking the port directly in each test?
    - What would a contract test look like, to make sure the simulator behaves like the real adapter?

## Fill with data

- Write a new test that uses the SendGreetingSimulator to populate two entries, then verify the table displays them correct
- Questions :
    - How does a screen reader describe your application ?
    - Is it easy to understand what is displayed ?
    - How improve accessibility ?

## add entry

### Open a dialog

- Write test that click on the "add people" button then verify that a dialog named "Add people to address book" is displayed
- Make the test pass with a modal dialog that contains only a head 1
- (if you struggle to make your test pass, you should read [💡 How to open a modal compatible with Testing Library](./tips-how-to-open-a-modal-compatible-with-testing-library.md))
- Questions :
    - Did you use a ```<dialog>``` or a ```<div>``` tag to implement this test ?
    - Did you link the title with the accessible name of the dialog ?
    - Did you try to access your work with a screen reader ? How was your experience ?

### Cancel button

- Write a test that check the dialog is not displayed anymore when click on cancel button
- Make the test pass
- Questions :
    - did you use [```within```](https://testing-library.com/docs/dom-testing-library/api-within/) keyword to access the button ?

### Accessible form

- Write test that fill fields first name, last name and email, then click ok
- Check in this test that the main page display the new entry in the table
- Questions :
    - Did you use getByLabelText or getByRole to access inputs ?
    - What are the difference between testing the table instead of check that data are correctly stored in the simulator ?
    - Did you try to fill the form with a screen reader activated ?

## send greet

- Add test to select some entries, click on send buttons. Verify through simulator that messages are sent to selected entries
- Questions :
    - How did you give each checkbox a unique accessible name?
    - What would happen to a screen reader user if all checkboxes were just labeled 'Selected'?
    - Did you try selecting entries and sending with a screen reader / keyboard only (no mouse)?
    - Was it clear which entries were selected before clicking Send?

## debrief

- Look at your tests.
    - How do they describe application behavior ? How can you improve their readability ?
    - Do you feel confident to add functionnality without introduce regression ?
    - Did you experience an unexpected red phase?
- What are your feeling about accessibility ?
    - Did you try a screen reader ?
    - Did you meet surprising difficulty or ease ?
    - Did you try turning off your screen and using only the keyboard + screen reader ?

### Clues :

- [Page object](https://martinfowler.com/bliki/PageObject.html)
- [Adapter contract testing](https://adapter-contract-testing.github.io/adapter-contract-testing-papers/)
- [Testing library queries](https://testing-library.com/docs/queries/about/)
- [ARIA Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)

![Improve your tests with page object](./coarse-grained-test.png)