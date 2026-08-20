# Workflow Comparison: Vague vs Precise Prompting

## Setup

**Feature:** Settings form (topic, tone, length) with validation.

**Round 1 prompt (vague):**
> Add a settings form for my blog generator.

**Round 2 prompt (precise):**
> Build a settings form component for the blog idea generator at `src/components/SettingsForm.jsx`.
>
> Requirements:
> - Fields: topic (text input, required, min 3 characters), tone (dropdown: Casual/Formal/Technical), length (dropdown: Short/Medium/Long)
> - Validation: show inline error if topic is empty or under 3 characters when submitted
> - Accessibility: proper `<label>` elements linked to inputs, `aria-invalid` on error, keyboard-navigable
> - Follow the conventions in CLAUDE.md
>
> First explore the existing `src/` structure, then write a short plan before coding.
> After building it, write unit tests for the validation logic and run them to confirm they pass.

Round 1 used a single vague prompt, and the output was accepted as-is. Round 2 used a precise prompt with a file reference, explicit constraints, and a mandatory test-verification step, run through Cursor's agent/plan mode.

## Correctness

Round 1 diverged from the brief in several ways: it created `GeneratorSettingsForm.jsx` instead of `SettingsForm.jsx`, added two unrequested fields (`contentType`, `writingStyle`) for five fields total instead of three, used the wrong tone options (Professional/Casual/Friendly/Persuasive/Informative instead of Casual/Formal/Technical), and rendered the topic field as a `<textarea>` instead of an `<input>`. No validation tests were written or run, so correctness was never actually verified.

Round 2 matched the spec exactly: correct file path, exactly three fields, correct tone options, and validation logic extracted into `settingsValidation.js`, covered by 5 unit tests plus 4 component tests — all 9 passing after running `npm test`.

## Accessibility

Round 1 included basic labels and `aria-invalid`, but error messages were not linked via `aria-describedby`, and accessibility was never explicitly verified. Round 2 linked every label to its input via `htmlFor`/`id`, added `aria-invalid` on error, linked error text with `role="alert"` and `aria-describedby`, used native `<input>`/`<select>` elements for built-in keyboard support, and verified label-input linking directly in tests via `getByLabelText`.

## Edge Cases

Round 1 handled empty and under-3-character input but missed whitespace-only input, and added an unrequested 500-character max length. No edge cases were tested. Round 2 explicitly handled empty, whitespace-only, under-length, and valid-with-padding cases across 8 tests, and deliberately skipped the out-of-scope max-length rule to stay within spec.

## Review Effort

Round 1 required manual fixes — renaming the component, removing extra fields, correcting tone options, changing the textarea to an input, and writing validation tests from scratch — roughly 20–30 minutes of rework across ~7 files. Round 2 needed only minor test-runner compatibility fixes (made by the AI itself) across 5 focused files, reviewable in about 5 minutes, with tests green and the output spec-aligned.

## AI Mistake Caught

In Round 1, the AI silently expanded scope — adding two extra fields and rewriting `App.js` with a preview panel — when only a settings form component was requested. In Round 2, the test run caught two real bugs: an incompatible `userEvent.setup()` call for the project's `testing-library` version, and a `validateTopic()` function returning `null` on success when React Hook Form expected `true`, which silently blocked form submission. Both were fixed and re-verified by rerunning the tests.

## Takeaway

A vague prompt produces code that looks roughly right but drifts in scope, field naming, and unverified behavior. A precise prompt with explicit constraints and a mandatory test-verification step cut manual review effort by roughly 80% and caught two bugs that would otherwise have shipped silently.