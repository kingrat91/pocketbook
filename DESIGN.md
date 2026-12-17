# Pocketbook · Design

The visual language, design rules and components of Pocketbook, and how design work is done. For what the product does, see **[README.md](README.md)**.

| | |
|---|---|
| **Owner** | Ana |
| **Figma** | File `V7EWhteSdmlNy4gnsiyQJC`, page "Pocketbook" |
| **Last updated** | 7 December 2026 |

---

## Contents

1. [Look and feel](#1-look-and-feel)
2. [Design rules](#2-design-rules)
3. [Key measurements](#3-key-measurements)
4. [Components](#4-components)
5. [Figma frames](#5-figma-frames)
6. [Working agreements](#6-working-agreements)

---

## 1. Look and feel

- Dark "night glass" style: frosted, slightly transparent cards over a dark gradient that follows the accent colour.
- Mono theme: only shades of the accent; no grey text, no black, no pastels. Green and red are used only for savings history amounts.
- Font: Inter.

---

## 2. Design rules

- **Even sizes only.** No odd numbers for sizes, spacing or font sizes. Small text is 12px (labels, captions) or 14px (body, descriptions, empty states); nothing at 13px.
- **Nested auto layout.** Group from the innermost pair outward, each group with its own gap (for example: title + line, then + icon, then + button, then + the card header), so every spacing can be tuned for hierarchy.
- **Separate groups for content and actions**, so their spacing can differ.
- **Dividers are their own elements** between rows, never a stroke on the row, so changing the gap keeps the line centred.
- **Never a stroke and a shadow on the same element.** Shadows, when used, are soft and clean.
- **Components follow UX basics:** less padding on the icon side of a button, labels optically centred.
- **Hit areas of at least 24px** for small controls (checkboxes, challenge ticks, small text links), added invisibly around the control so the look doesn't change. 44px on phones.
- **Reordering always has a non-drag way:** Move up / Move down (Planner item menu, budget row edit dialogs).
- **Placeholder text** in English with English names.

---

## 3. Key measurements

| Element | Value |
|---|---|
| Page title | 44px, regular, on every page (Settings and Profile too) |
| Card | 20px radius, 20px top/bottom and 16px side padding, 16px gap |
| Card title | 16px medium, next to a 40px accent icon circle |
| Rows | 44px min height, 4px side padding, divider between rows |
| Totals | 14px semibold amount, 12px muted label |
| Modal | 480px wide, 20px radius, 24px padding, 20px title, 40px fields, border only |
| Buttons | 40px pill in headers, modals and empty states; 28px solid accent "+" in card headers |

**On phones (up to 760px wide)**
- Navigation is a docked bar along the bottom edge: icons only (24px, with their names for screen readers), a 56×40px accent pill on the active page, and the avatar on the right. Pages leave 96px free below the content (plus the phone's gesture area), so nothing ends up hidden behind it.
- Every control has a touch area of at least 44×44px. It is added invisibly around the control, so the look doesn't change.
- The bottom bar hides while typing in a page field, and modals cover it.
- Layouts keep clear of the status bar and the gesture bar (safe areas).
- Page headers: the title is 28px and the line under it 14px. The page's main action (New challenge, New list, + Event) sits top right, level with the title; other actions (month switcher, Edit…) go on a row below.
- Home header is split: the greeting (24px, without the name, which stays on the laptop) on the left, the time (40px, light) on the right with the moon and date under it. The subtitle is hidden.
- Home stacks into one column in the desktop reading order: Budget, Calendar, Challenges, Planner. The calendar's hover tips are off on touch screens (a tap opens the day).
- Budget: the donut sits on top, with the legend full width below it.
- Challenges: each card has the name, rule and progress on the first line and the 7 days across the full width below.
- Planner list: 24px check circles and 56px rows. Each item has a ⋮⋮ handle (touch and drag to reorder) and a 44px "⋯" menu: Move up, Move down, Due date, Delete. A due date shows only once it is set.
- Calendar: a week strip (‹ › or swipe it to change weeks; dots mark busy days) and an agenda from the selected day. It shows that day, then the days with something on over the next two weeks. Each entry has a time ("All day" / "Due"), a colour bar and a title. Tap an event to edit it, a task to open its list, or a day's heading for the full day (events, tasks, challenges). The month grid stays on the laptop.

---

## 4. Components

Nav Tab, Tab Pill, Button, Button/Ghost, Button/Icon, Add Button, Avatar, Card Header, Empty State, Checkbox, Count Badge, Progress Bar, Divider, Money Row, Bill Row, Installment Row, Legend Row, Month Switcher, Task Row, List Row, Checklist Item, List Card, Habit Cell, Habit Row, Challenge Row, Day Label, Day Bar, Calendar Day, Calendar Cell, Event Pill, Tooltip, Field, Segmented, Toggle Field. Icons are in the Icons frame.

---

---

## 5. Figma frames

| Frame | Shows |
|---|---|
| Home — Pocketbook | Home with data (source of truth for Home) |
| Home — empty states | Home with no data: the three widget empty states |
| Planner widget — states | Home Planner widget, collapsed and expanded |
| Budget — Pocketbook | Budget page |
| Challenges — Pocketbook | Challenges page with active, upcoming and finished challenges |
| Planner — Pocketbook | Planner overview with list and note cards |
| Planner list — Pocketbook | A single list |
| Calendar — Pocketbook | Calendar month |
| Modals — Pocketbook | New list or note, New challenge, Update savings |
| Components / Icons | All components and icons |

---

## 6. Working agreements

- Decide ambiguous requests together before building; show visual options side by side before changing a direction.
- Ask before starting long or costly work.
- Keep verification light: one screenshot per visible change.
- Every change comes as a pull request with a short, clear name, reviewed and merged on github.com.
- Figma and the app stay in sync. The owner's own Figma edits are never reverted.
