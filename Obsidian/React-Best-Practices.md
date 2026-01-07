# React Best Practices (Draft)

*Based on modern standards and component composition patterns.*

## 1. Project Structure
Each application should follow a feature-based or domain-based structure (even for small apps, it builds good habits).

```text
src/
  components/    # Shared/Atomic UI components (Button, Input)
  features/      # Domain specific logic (e.g., CoffeeTimer, ColorPreview)
  hooks/         # Custom hooks
  utils/         # Pure helper functions
  App.jsx        # Root component
```

## 2. Component Composition
-   **Single Responsibility**: Components should do one thing. If a component grows > 100 lines, extract sub-components.
-   **Props vs. State**: Prefer derived state over syncing state. If `fullName` can be calculated from `firstName` and `lastName`, do not store `fullName` in state.
-   **Conditionals**: Use early returns for loading/error states to keep the main render clean.

## 3. State Management
-   **Local First**: Start with `useState`.
-   **Lift Up**: Move state up only when siblings need to share it.
-   **Context**: Use `Context` only for global preferences (Theme, User) or complex feature-scoped state (e.g., a multi-step wizard). Avoid "Context Hell".

## 4. Naming Conventions
-   **Components**: PascalCase (e.g., `SubmitButton.jsx`).
-   **Hooks**: camelCase with `use` prefix (e.g., `useWindowSize.js`).
-   **Handlers**: `handle[Event]` (e.g., `handleSubmit`, `handleClick`). Props that accept handlers should look like `on[Event]` (e.g., `onClick={handleClick}`).

## 5. CSS / Styling
-   **Modules or CSS-in-JS**: Avoid global CSS.
-   **Variables**: Use CSS Variables (Custom Properties) for theme values (colors, spacing).
-   **Scoping**: Ensure styles don't leak. If using plain CSS, use specific class naming (BEM-ish).

## 6. Performance
-   **Colocation**: keep state as close to where it's used as possible.
-   **Keys**: Always use stable, unique IDs for lists. Never use `index` if the list can be reordered or filtered.

## 7. Clean Code
-   **Destructuring**: Destructure props in the function signature.
    ```jsx
    // Good
    const Card = ({ title, children }) => ...
    
    // Avoid
    const Card = (props) => ...
    ```
-   **Imports**: Group imports (React, 3rd Party, Local).
