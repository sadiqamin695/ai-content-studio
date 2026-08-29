# Prompts Used During Development

## Prompt 1: Component Structure & State Plan

**Prompt:**
> I'm building an AI Blog Idea Generator React app. Core flow: user enters a topic + settings (tone, length — already have SettingsForm.jsx), clicks generate, sees 3-5 blog title + outline suggestions, and can save/favorite any of them to a persisted list.
>
> Explore my current src/ structure, then propose a component breakdown (component names, responsibilities, state management approach) before writing any code.

**What AI produced:**
Proposed a 4-component structure — `App`, `SettingsForm`, `ResultsList`, `FavoritesList` — with shared state lifted up to `App.js` via `useState`, plus an extra `src/data/` folder for "sample content" that wasn't part of the requirements.

**Manual fix needed:**
Removed the unrequested `src/data/` folder to keep the structure aligned with what was actually needed. Confirmed the plan didn't pull in an external state library (Redux) for what is a small, single-page app — kept it to plain `useState`.

---

## Prompt 2: Idea Generation Logic

**Prompt:**
> Create src/utils/generateIdeas.js that takes {topic, tone, length} and returns 3-5 mock blog title + outline suggestions (hardcoded templates combined with the topic — no real API call needed yet). Export an async function generateIdeas(settings) that simulates a network delay with setTimeout, so the UI can show a loading state.

**What AI produced:**
A working `generateIdeas()` function with 5 title templates that inserted the topic string, wrapped in a `setTimeout`-based delay to simulate an API call.

**Manual fix needed:**
The `tone` and `length` settings were accepted as parameters but never actually used in the template logic — a "Formal" request returned the same output as "Casual." Rewrote the template selection to branch on `tone`, and varied the outline detail based on `length`.

---

## Prompt 3: Results & Favorites Components

**Prompt:**
> Create src/components/ResultsList.jsx that displays the array of generated ideas (title + outline) as cards, each with a "Save" button. Create src/components/FavoritesList.jsx that shows saved ideas, persisted to localStorage, with a "Remove" button. Wire both into App.js alongside the existing SettingsForm.

**What AI produced:**
Both components rendered correctly, but `FavoritesList` used the array index as the React `key` prop, and localStorage was written on every render rather than only when favorites actually changed.

**Manual fix needed:**
Changed the `key` prop to each idea's generated id instead of its array index, since index-based keys break once an item is removed. Wrapped the localStorage write in a `useEffect` keyed on the favorites array so it only fires on an actual change.

---

## Prompt 4: Wiring It All Together

**Prompt:**
> Connect SettingsForm, generateIdeas, ResultsList, and FavoritesList in App.js: on form submit, call generateIdeas with the form values, show a loading spinner, then render results. Handle the empty state (no results yet) and error state gracefully.

**What AI produced:**
A working end-to-end flow with a loading spinner on submit, but no empty-state message before the first generation, and generation errors were only logged to the console with no visible feedback to the user.

**Manual fix needed:**
Added a placeholder message ("Enter a topic to get started") for the initial empty state, and wrapped the `generateIdeas` call in a try/catch with a visible error banner instead of a silent `console.log`.