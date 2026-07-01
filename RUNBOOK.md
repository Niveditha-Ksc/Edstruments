# Run and Test Guide

## Prerequisites
- Node.js installed on your machine
- npm available in your terminal

## Install dependencies
From the project root, run:

```bash
npm install
```

## Start the app locally
Run:

```bash
npm run dev
```

Then open the local URL shown by Vite in your browser.

The app uses Material UI components for the filter controls and layout, including improved date range inputs.

## Test the functionality
Once the app is running:
1. Open the page in the browser.
2. Verify that the filter controls render based on the sample schema.
3. Type into the title field and confirm the results update in real time.
4. Change values in select, multiselect, range, date, and checkbox inputs.
5. Click Reset and confirm the filter form returns to its default state.

## Run automated tests
From the project root, run:

```bash
npm test -- --run
```

## Build for production
To verify the production build:

```bash
npm run build
```

## Optional: Storybook
If you want to explore the component in Storybook, run:

```bash
npm run storybook
```
