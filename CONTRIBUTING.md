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
