# Accessibility Audit: Pocketbook

**Standard:** WCAG 2.1 AA (with WCAG 2.2 notes) | **Date:** 7 December 2026
**Scope:** Home, Budget, Challenges, Planner, Planner list, Calendar, Settings, and a modal (Add income), with the example data, in the Violet, Yellow and Lime themes.
**Method:** automated scan (axe-core), measured colour contrast, keyboard-only walkthrough, a narrow-viewport check equal to 200% zoom, and a code review of names, roles and states.

## Summary

**Issues found:** 11 | **Critical:** 2 | **Major:** 5 | **Minor:** 4

**What's already good**

- Muted and faint text pass comfortably: 12.4:1 and 8.2:1 on the cards.
- Page language set, `nav` and `main` landmarks, one `h1` per page, `h2` card titles.
- A visible focus ring (2px accent) on every focusable element.
- Escape closes modals and the avatar menu.
- Reduced motion is respected: animations and confetti are off when the system asks.
- Toasts use `role="status"`, so screen readers announce them.
- Icon-only buttons and challenge ticks have descriptive labels ("No sugar, 4 Dec"). The donut has an accessible name.
- No horizontal scrolling at 200% zoom on any page.

## Status (7 December 2026)

Fixed and re-tested: #1 (button contrast, option B: white text with a slightly deeper fill on Violet, Red and Pink; dark text on Lime, Cyan, Yellow and Orange), #3, #5, #6, #7, #8, #11, #12, #13. Event text in calendar cells was lightened as well.
The automated scan now reports no contrast or labelling issues on any page, in any of the 7 themes.
17 December 2026: #9 and #10 fixed and re-tested. Budget rows (income, bills, installments) have Move up / Move down in their edit dialog. Checkboxes, challenge ticks, the Savings "Recent" and "View all" links, the Back link and the moon on Home now have a hit area of at least 24px (44px on phones), with the same visual size. While testing #9 we also fixed a bug behind #7: Enter on a budget row opened its dialog and the same key press saved and closed it at once. Every finding in this audit is now fixed.

---

## Findings

### Perceivable

| # | Issue | WCAG | Severity | Recommendation |
|---|---|---|---|---|
| 1 | White text on the accent is too weak in 5 of 7 themes: buttons, the active nav tab, active filter tabs, the RSD/EUR switch, "+" icons. Violet 4.23:1, Pink 3.53:1, Red 3.76:1, Orange 2.80:1, Cyan 2.43:1 (need 4.5:1). One CSS rule forces white on primary buttons even when `onAccent()` would pick dark. | 1.4.3 Contrast | 🔴 Critical | Pick the label colour by measured contrast (white or near-black, whichever is higher). Remove the forced `color:#fff`. For Violet, darken the button fill slightly or use dark text. |
| 2 | Accent used as a sign of state (ticks, progress fill, Today) is 4.08:1 on cards in Violet. That passes the 3:1 needed for graphics; noted for completeness. | 1.4.11 Non-text | ✅ Pass | No change needed. |
| 3 | Calendar days outside the month are 2.52:1. | 1.4.3 Contrast | 🟢 Minor | Raise to at least 3:1 if they're meant to be read; otherwise acceptable as de-emphasised. |
| 4 | Savings history uses green/red for added/withdrawn. A "+" or "−" sign is also shown, so colour isn't the only cue. | 1.4.1 Use of colour | ✅ Pass | Keep the signs. |

### Operable

| # | Issue | WCAG | Severity | Recommendation |
|---|---|---|---|---|
| 5 | **Modals don't hold focus.** Tabbing past the last button moves focus to the page behind (tested in Add income). | 2.4.3 Focus order | 🔴 Critical | Keep Tab and Shift+Tab inside the open modal. |
| 6 | **Focus isn't returned** after a modal closes: it lands on another button, not the one that opened it. | 2.4.3 Focus order | 🟡 Major | Remember the opening element and refocus it on close. |
| 7 | Clickable rows (bills, income, expenses, installments, savings history) are focusable `div`s. Enter works, Space doesn't. | 2.1.1 Keyboard | 🟡 Major | Make the row a button (or add `role="button"` and handle Space). |
| 8 | Content only on hover: details in the mini calendar on Home, and the moon-phase tooltip. The Calendar legend tooltip does open on keyboard focus. | 1.4.13 / 2.1.1 | 🟡 Major | Show the same tooltip on focus, or put the details in the button's label. Days already open a dialog on click. |
| 9 | Reordering budget rows works only by dragging. Planner lists have Move up/down buttons; Budget doesn't. | 2.1.1 Keyboard | 🟢 Minor | Add Move up/down to the row's edit dialog, or arrow keys on the grip. |
| 10 | Small click targets: checkboxes 18px, challenge ticks 22px, the "+" 28px. WCAG 2.1 AA has no size rule (44px is AAA). Under WCAG 2.2 AA (24px minimum) the 18px checkboxes fall short. | 2.5.5 (AAA) / 2.5.8 (2.2 AA) | 🟢 Minor | Give checkboxes and ticks a 24px hit area (padding, not a bigger visual). |

### Understandable

| # | Issue | WCAG | Severity | Recommendation |
|---|---|---|---|---|
| 11 | Two Settings fields, Currency and Euro exchange rate, have no programmatic label (the visible text isn't linked to the input). | 3.3.2 Labels | 🟡 Major | Link the text to the input with `<label for>` or `aria-labelledby`. |

Form errors already show a red border with a message ("Type the amount as a number, e.g. 5000"), and required fields stay focused. Good.

### Robust

| # | Issue | WCAG | Severity | Recommendation |
|---|---|---|---|---|
| 12 | The modal has no `role="dialog"`, `aria-modal` or a name tied to its title. | 4.1.2 Name, role, value | 🟡 Major | Add `role="dialog" aria-modal="true" aria-labelledby` (pointing to the title). |
| 13 | Bill, installment and checklist checkboxes are announced only as "Toggle". | 4.1.2 Name, role, value | 🟢 Minor | Name them, e.g. "Rent, paid" or "Mark Rent as paid". |

---

## Color Contrast Check

| Element | Foreground | Background | Ratio | Required | Pass? |
|---|---|---|---|---|---|
| Body text | text | card | 15.9:1 | 4.5:1 | ✅ |
| Muted text (subtitles, labels, RSD) | muted | card | 12.4:1 | 4.5:1 | ✅ |
| Faint text | faint | card | 8.2:1 | 4.5:1 | ✅ |
| Button label, Violet | #ffffff | #8b5cf6 | 4.23:1 | 4.5:1 | ❌ |
| Button label, Pink | #ffffff | #ec4899 | 3.53:1 | 4.5:1 | ❌ |
| Button label, Red | #ffffff | #ef4444 | 3.76:1 | 4.5:1 | ❌ |
| Button label, Orange | #ffffff | #f97316 | 2.80:1 | 4.5:1 | ❌ |
| Button label, Cyan | #ffffff | #06b6d4 | 2.43:1 | 4.5:1 | ❌ |
| Button label, Lime / Yellow | #0b0b0c | accent | ~10:1 | 4.5:1 | ✅ |
| Accent graphics (ticks, bars), Violet | #8b5cf6 | card | 4.08:1 | 3:1 | ✅ |
| Calendar day outside month | #5d5773 | #1b1830 | 2.52:1 | 4.5:1 | ❌ (minor) |

## Keyboard Navigation

| Element | Tab | Enter / Space | Escape | Arrows |
|---|---|---|---|---|
| Top navigation, buttons | ✅ | ✅ / ✅ | — | — |
| Budget and history rows | ✅ | ✅ / ❌ | — | — |
| Challenge ticks, checkboxes | ✅ | ✅ / ✅ | — | — |
| Modal | ⚠️ focus escapes | ✅ submit | ✅ closes, focus not returned | — |
| Avatar menu | ✅ | ✅ | ✅ | — |
| Calendar legend (ⓘ) | ✅ shows on focus | — | — | — |
| Mini calendar tooltips | ✅ focusable | opens day | — | ❌ no tooltip on focus |
| Budget row reorder | — | Move up / Move down in the edit dialog | — | ✅ |

## Screen Reader (code review)

| Element | Announced as | Issue |
|---|---|---|
| Nav tab | "Budget, button" | — |
| Challenge tick | "No sugar, 4 Dec, toggle button, pressed" | — |
| Bill checkbox | "Toggle, toggle button" | Missing what it toggles |
| Budget row | "Rent 55,000 RSD" (generic) | Not announced as a button |
| Modal | Content only | Not announced as a dialog |
| Donut chart | "Where the money goes, image" | Fine; the legend carries the numbers |

---

## Priority Fixes

1. **Readable button labels in every theme (#1).** This affects everyone, most of all people with low vision, and it fails in 5 of 7 themes, including the default Violet.
2. **Modal focus: trap and return (#5, #6, #12).** Keyboard and screen-reader users can lose their place on every form.
3. **Rows as real buttons, plus named checkboxes (#7, #13).** Keyboard and screen-reader users get the right role and the Space key.
4. **Tooltips on focus, labels in Settings (#8, #11).** This makes all information reachable without a mouse.
5. **Nice to have (#3, #9, #10):** clearer out-of-month days, keyboard reordering, 24px hit areas.

*Automated tools catch roughly a third of issues. A final pass with VoiceOver (Mac/iPhone) is recommended after the fixes.*
