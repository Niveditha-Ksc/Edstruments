# Master Prompt for This Repository

## Purpose
Create a React + TypeScript project for a dynamic filter component system that can render schema-driven filters, apply them to a list of sample items, and demonstrate the behavior through a simple UI and supporting tests.

## Goals
- Build a reusable dynamic filter component.
- Support multiple field types such as text, select, multiselect, number-range, date-range, and checkbox.
- Show active filters in a summary UI.
- Provide reset functionality that clears all current filter values.
- Use mock data and mock API endpoints to simulate loading filters and items.
- Add unit tests to verify rendering, state updates, and reset behavior.
- Ensure the solution compiles cleanly and passes tests.

## Technical Requirements
- Use React with TypeScript.
- Use Vite for bundling and development.
- Use Vitest and Testing Library for unit tests.
- Use Storybook for component exploration if needed.
- Follow clean coding standards with clear component structure and maintainable logic.
- Ensure type safety and avoid build errors.

## Functional Requirements
1. The app should load filter definitions and sample items from mock API handlers.
2. The filter component should dynamically render controls based on a provided schema.
3. The component should update filter values in real time.
4. The UI should display a summary of active filters.
5. A reset button should restore the default empty state.
6. The filtered results should update based on the current filter values.

## Implementation Guidance
- Keep the filter logic schema-driven and extensible.
- Use typed filter values and field definitions.
- Separate rendering logic from business logic where possible.
- Add regression tests for critical behaviors such as typing, reset, and state propagation.
- Validate the implementation by running tests and building the app.

## Expected Deliverables
- A working React app with a dynamic filter system.
- A reusable DynamicFilter component.
- Sample data and mock endpoints.
- Unit tests covering key interactions.
- A concise project documentation file.

## Best-Practice Notes
- Prefer small, focused components.
- Use meaningful names for props, state, and helper functions.
- Avoid unnecessary complexity.
- Ensure state updates are handled predictably and tested.
- Keep the codebase easy to extend with new filter types.
