# How AI Assisted

AI (Cursor, agent/plan mode) was used throughout to scaffold the component
structure, generate boilerplate for forms/lists, and write the mock idea
generation logic. Each output was reviewed before being accepted rather than
merged as-is — this caught several issues that weren't visible from just
reading the code casually, and each was corrected manually before moving to
the next prompt.

AI was strongest at repetitive scaffolding: component skeletons, prop wiring,
and boilerplate like the localStorage read/write pattern. It was weakest at
things that require holding the whole app's behavior in mind at once — using
settings that were passed in but not consumed, edge cases like the empty
state, and correctness details like which value to use as a list key. Those
needed direct review every time, not just a glance at whether the UI looked
right.

## Manual Correction Examples

**1. Unused settings in generation logic**
AI-generated `generateIdeas.js` accepted `tone` and `length` as parameters
but never branched on them, so a "Formal" request produced the same output
as "Casual." Rewrote the template selection to actually use `tone`, and
varied outline detail based on `length`.

**2. Array index used as React key**
AI-generated `FavoritesList` used the array index as the React `key` prop,
which breaks once an item is removed and the list re-renders. Changed it to
use each idea's generated id instead.

**3. Unnecessary re-writes to localStorage**
AI-generated code wrote to localStorage on every render instead of only
when the favorites list changed. Wrapped the write in a `useEffect` keyed
on the favorites array so it only fires on an actual change.

**4. Missing empty and error states**
The initial wiring in `App.js` handled the loading state but showed nothing
before the first generation and only logged errors to the console. Added a
placeholder message for the empty state and a visible error banner wrapped
around the `generateIdeas` call instead of a silent `console.log`.

## Takeaway

AI meaningfully sped up scaffolding and repetitive wiring, but every output
still needed a deliberate review pass — the bugs it introduced weren't
things that would show up from just glancing at the running app; they
needed reading the actual logic (unused parameters, key props, effect
dependencies) to catch.