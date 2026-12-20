# Contributing to Vero

Thank you for your interest in contributing! We welcome all contributions to improve this project.

## How to Contribute

1. **Fork the repository** and clone it locally.
2. **Create a new branch** for your feature or bugfix:
   ```sh
   git checkout -b my-feature
   ```
3. **Install dependencies**:
   ```sh
   npm install
   ```
4. **Make your changes** and add tests if applicable.
5. **Run tests and lint checks**:
   ```sh
   npm run lint
   npm test (not yet implemented)
   ```
6. **Commit your changes** with a clear, descriptive message:
   ```sh
   git commit -m "feat: added ability to specify size of Dialog component"
   ```
7. **Push your branch** and open a pull request.

## Code Style

- Follow the existing code style and conventions.
- Use Prettier for formatting: `npm run format`.
- Run ESLint before submitting: `npm run lint:fix`.

### Class names and refs on components

- Put the `vero-*` class (such as `vero-date-picker`) on the component's outermost element.
- On a form field or other control, put `className` and `ref` on the same element: the one the
  user interacts with, such as the input, the trigger button or the switch. For a component
  with no wrapper, that's the one element. On a layout or display component, such as FormItem
  or Image, `className` goes on the outer element.
- Give any other part that needs styling its own prop, named after the part:
  `popoverClassName`, `listClassName`, `triggerClassName`, `panelClassName`.
- Describe each in its doc comment, such as "Classes for the trigger button, merged after the
  defaults."

## Docs pages

### Markdown in MDX

MDX pages support GitHub-flavored Markdown through `remark-gfm`, so write tables as Markdown
tables rather than HTML. It also turns bare URLs and email addresses into links: write an
example address as a string, such as `{'name@example.com'}`, to keep it plain text.

### What screen readers hear

When a control's accessible name depends on how it's labelled or on its value, such as a
trigger that reads "Start date March 14, 2024", its docs page shows a "What screen readers hear"
table in the Accessibility section:

- List the cases in `stories/screenReaderNames.tsx` next to the component, as
  `ScreenReaderNameCase`s: what's on the page (`when`), the markup (`example`) and the name
  (`name`). Cover a FormItem with and without a value, an `aria-label` with no visible label,
  no label at all, and any state that changes the name, such as disabled.
- Add a `description` where hint or error text is read after the name, and a `value` where the
  control's value is read separately, such as a field's text or a select's chosen option. The
  table adds a column for each when any row has one.
- Set `control` to a CSS selector when the control isn't the first element with
  `data-component`, such as `'input'`. A component with two controls, such as a field and its
  button, lists both in one table, starting each `when` with the part, such as "Calendar
  button, …".
- `name` is what Chromium computes. Where jsdom computes something else, such as for a
  placeholder, which it ignores, also set `jsdomName` with a comment, and the tests check that.
- Show them with `<DocsScreenReaderNames rows={screenReaderNames} />` after the "Your responsibility" card.
- Check them with `describeScreenReaderNames(screenReaderNames)` in the component's tests, so the
  table can't drift from the component.
- Check the names in a browser too, such as in Chrome's accessibility tree. jsdom's name
  calculation can differ.

Update the cases whenever a change affects what's read.

## Pull Request Guidelines

- Describe your changes clearly in the PR description.
- Reference related issues if applicable.
- Ensure all tests pass and there are no lint errors.

## Reporting Issues

- Use [GitHub Issues](https://github.com/capitaltg/vero/issues) to report bugs or request features.
- Provide as much detail as possible.

## Community

- Be respectful and constructive in all communications.

---

Thank you for helping make Vero better!
