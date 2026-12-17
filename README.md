# Pocketbook

A private, single-user web app for the everyday admin of life: money, small challenges, lists and plans, in one calm place.

| | |
|---|---|
| **Owner** | Ana (product, design, front end) |
| **Status** | MVP in personal testing |
| **Platform** | Web, desktop first, works on mobile |
| **Stack** | One HTML file, plain JavaScript and CSS, no build step |
| **Data** | Saved on each device (localStorage) and synced through Supabase after Google sign-in |
| **Design** | [DESIGN.md](DESIGN.md) · Figma file `V7EWhteSdmlNy4gnsiyQJC`, page "Pocketbook" |
| **Last updated** | 16 December 2026 |

---

## Contents

1. [Product overview](#1-product-overview)
2. [Scope](#2-scope)
3. [Navigation and structure](#3-navigation-and-structure)
4. [Features](#4-features)
5. [Data and storage](#5-data-and-storage)
6. [Technical overview](#6-technical-overview)
7. [Decisions log](#7-decisions-log)
8. [Roadmap and backlog](#8-roadmap-and-backlog)
9. [Known limitations](#9-known-limitations)
10. [Hosting and sync setup](#10-hosting-and-sync-setup)

Design rules, components and how we work on the design are in **[DESIGN.md](DESIGN.md)**.
---

## 1. Product overview

### Problem
Personal planning is split across a paper notebook, a banking app, notes and memory. Monthly budgeting, small habits and one-off lists ("Weekend reset", groceries, things to buy) each live somewhere different, so nothing gives a quick view of what matters today.

### Goal
One private place to:

- see this month's money at a glance and keep bills, installments and savings in order;
- run small, achievable challenges and tick them off day by day;
- create lists the way you would in a notebook, and see the active ones on Home;
- glance at the month in a calendar.

### Target user
One person (the owner), using it mostly on a home computer at the weekend and at the start of the month, and on a phone during the week.

### Product principles

- **Calm over busy.** Home is a glance at today, not a report. Little data, clear hierarchy, no pressure.
- **Motivating, not gamified.** Progress bars and a small celebration, no points or streak shaming.
- **Fun is in setting things up.** Lists and challenges are quick to create; no rigid routines.
- **Consistent language.** A widget is named like the page it opens (Budget, Challenges, Planner, Calendar). The same words are used everywhere ("challenge", not "goal").
- **Private by default.** Only the owner's Google account can sign in, and the database only answers to that account.

---

## 2. Scope

### In scope (MVP)

- Home with Budget, Calendar, Challenges and Planner widgets
- Budget: income, monthly bills, installments, additional expenses, savings, month-by-month
- Challenges: separate daily or weekly challenges with a set length or no end
- Planner: checklists and notes with categories
- Calendar: month view with events, tasks with due dates and challenge days
- Profile (name, photo), Settings, accent themes, PIN lock
- Export and import of all data
- Google sign-in and sync between devices, working offline

### Out of scope (for now)

- Sharing with other people
- Bank connections or automatic transaction import
- Notifications and reminders
- Native mobile apps

---

## 3. Navigation and structure

Top bar: logo, a pill-shaped navigation, and the avatar menu on the right. On phones the navigation is a docked bar along the bottom with icons only.

**Switching pages:** on a phone, swipe left or right in the middle of the screen to go to the next or previous page in the order below. Swipes from the screen edges stay with Android's back gesture, and swipes inside sideways-scrolling areas, fields or drag handles are ignored. On a keyboard, ← and → do the same (not while typing; Alt+← stays the browser's Back). Both stop at Home and Calendar and do nothing in Settings, Profile or an open modal.

| Order | Page | Purpose |
|---|---|---|
| 1 | **Home** | Today at a glance |
| 2 | **Budget** | This month's money |
| 3 | **Challenges** | Small challenges, ticked one day at a time |
| 4 | **Planner** | Lists, checklists and notes |
| 5 | **Calendar** | The month: events, due tasks, challenge days |

**Avatar menu:** sync status, Profile, Settings, accent colour, Log out (locks the app with the PIN).

Every page uses the same header: a light 44px title, a muted subtitle, and the main actions on the right (pill buttons, month switcher).

---

## 4. Features

### 4.1 Home
A one-screen overview that never scrolls on common laptop sizes (checked at 1280×720, 1366×768, 1440×900 and 1920×1080).

- Greeting with the owner's name, a large clock, the date and the moon phase (details on hover).
- **Budget widget:** balance for the month and expenses paid (bills and installments).
- **Calendar widget:** small month with dots on days that have something; hover shows details, click opens the day.
- **Challenges widget:** this week's ticks for every active challenge, plus "Finished today".
- **Planner widget:** active lists, collapsed with a count; one list open at a time, scrolling inside the card.
- **Empty states.** Each widget has the same structure: icon, title, one line and a button that opens the right form.

| Widget | Title | Line | Button |
|---|---|---|---|
| Budget | No budget this month | Add your income to start tracking it here. | Add income |
| Challenges | No active challenges | Create a challenge to start tracking it here. | New challenge |
| Planner | No active lists | Create a list to start tracking it here. | New list |

If challenges exist but none have started, Home lists the upcoming ones ("Starts in 3 days") above a compact empty state.

### 4.2 Budget
A fixed two-column layout, month by month (month switcher in the header).

| Card | What it does |
|---|---|
| **Where the money goes** | Donut and legend: bills, installments, other expenses, saved, left to spend. The amount left is in the centre. |
| **Income** | Income rows with a footer total. Shows 3 rows, then scrolls. |
| **Savings** | Current balance and a "Recent" history that fills the space next to Income (green for money added, red for withdrawals) and scrolls. "+" opens Update savings with an Add money / Withdraw switch. Clicking the balance opens the full history and Set balance. |
| **Additional expenses** | One-off expenses with date and category. Shows 5 rows, then scrolls. |
| **Installments** | Plans with progress ("4 of 12 paid · last payment Jul 2027 · 120,000 left") and a paid checkbox for the current month (faded and dashed in a month with no payment due). Shows 3, then scrolls. |
| **Monthly bills** | "Paid 3 of 8" bar, a paid checkbox per bill, a footer total. Fills the column and scrolls. Unpaid bills stay on top; a bill ticked as paid slides down below them (the same goes for installments). |

Behaviour:

- Bills and income can repeat every month, optionally with the same amount.
- An empty month offers to copy income and bills from the previous month.
- Amounts can be entered in RSD or EUR (converted at the rate in Settings).
- Amount fields add thousands separators while typing and accept `5000`, `5,000`, `5.000`, `5 000`, `12,50`.
- A new installment can start with "Already paid for this month".
- A newly added row scrolls into view and is highlighted briefly.
- Rows can be reordered by dragging the grip that appears on hover, or with Move up / Move down in the row's edit dialog (keyboard friendly). Bills and installments move within their group (unpaid, paid, not due).

### 4.3 Challenges
Each challenge is one small, separate habit (for example "No sugar" or "Gym").

- **How often:** every day, or 1 to 6 times a week.
- **Length:** 7, 14, 21, 30, 60 or 90 days, or no end.
- **Weeks** run Monday to Sunday, matching the board.
- **The page:** "This week" header with day letters, then one row per challenge with its name, rhythm ("3× a week · Week 2 of 4"), seven clickable ticks with today highlighted, and progress on the right:
  - "5 of 14 days" for daily challenges with a length,
  - "2 of 3 this week" for weekly challenges,
  - "12-day streak" for daily challenges with no end.
- **Sections:** active challenges, then **Upcoming** (starts in the future), then **Finished**.
- **Celebration:** multicolour confetti when a weekly target is reached or a challenge is completed.
- Clicking a challenge's name opens Edit (and Delete).

### 4.4 Planner

- **Overview:** cards for each list with the title, description, a category icon in the corner, up to 5 items and a "2 of 5 done" bar. Notes show their text.
- **Categories:** a fixed set, each with an icon. Home (house), Travel (plane), Wishlist (star), Shopping (bag), Work (briefcase), Other (dot). Filter tabs at the top use the same icons.
- **List page:** progress, items with round checkboxes, optional due dates (shown on hover until set), drag to reorder, add row at the bottom, Clear completed, Edit, Delete.
- **New list or note:** Type (Checklist / Note), Title, Description, Category, Show on Home (checklists only).

### 4.5 Calendar

- Full-width month that fits the screen without scrolling.
- Each day shows events (with time), tasks due and a challenge dot; today's number sits in an accent circle.
- Click a day to see its events, tasks and challenges, and to add an event.
- The legend sits behind a small info icon in the header.

### 4.6 Profile, Settings and lock

| Area | Options |
|---|---|
| **Profile** | Name (used in the greeting and the top bar), photo (initials when empty) |
| **Settings** | Accent colour, currency, euro exchange rate, sync status and Sign out, export and import, example data, erase everything |
| **Accent themes** | Violet, Lime, Cyan, Yellow, Orange, Red, Pink. The background gradient and card tint follow the accent. |
| **PIN lock** | Log out locks the app until the 4-digit PIN is entered. It keeps casual eyes out; it is not strong security. |

---

## 5. Data and storage

- All data is saved as one JSON object in the browser's localStorage under the key `life-dashboard.v1`, so the app opens and saves without internet.
- **Sync:** after signing in with Google, every change is copied to Supabase (one row per account in the table `pocketbook`) a moment after it is made, or as soon as the device is back online. Other devices pick it up when they open, come back online, return to the foreground, or once a minute.
- **Not synced:** the current page and other view state (`ui`), and whether the PIN lock is on (each device locks separately).
- **Conflicts:** if both devices were edited while offline, the copy changed most recently wins everywhere. The other copy is kept on that device as a backup, listed under Settings → Sync → **Earlier versions**.
- **Earlier versions:** Supabase keeps older copies of the account data in the table `pocketbook_history`: when the data changes it saves the copy being replaced, at most once an hour, and keeps the latest 50. Right before **Erase everything**, **Import**, **Load example** or **Restore**, the app also asks Supabase to save the current copy straight away (if offline, as soon as it's back online) and keeps this device's copy as the local backup. Settings → Sync → **Earlier versions** lists them by date and time with **Restore**. Restoring syncs to every device, and the copy it replaces stays restorable. Listing account versions needs internet; the local backup works offline.
- **Sign out** (Settings → Sync) removes this device's copy; the data stays in the account.
- **Moving data by hand:** Settings → Export, then Settings → Import. Import replaces everything, on all devices.
- **Migrations** run on load, so older data keeps working. Example: challenges that used to contain several activities are split into separate challenges, keeping every tick.

Main data areas:

| Area | Holds |
|---|---|
| `settings` | Name, photo, accent, currency, exchange rate, PIN (hashed), lock state |
| `budget` | Months (income and bills per month), repeating templates, installments, expenses, savings history |
| `challenges` | Name, rhythm (daily or times a week), start, length, ticks per day |
| `lists` | Checklists and notes, items, category, Show on Home |
| `events` | Calendar events with date, time and colour |
| `ui` | Current page, month and other view state |

---

## 6. Technical overview

- **One file:** `index.html` holds the markup, styles and script. No framework, no build step, no dependencies.
- **Run locally:** open the file in a browser (double-click). Avoid in-app file previews, which may not keep saved data.
- **Live address:** https://kingrat91.github.io/pocketbook/ (GitHub Pages, published from `index.html` on the `main` branch).
- **Structure inside the script:**
  - state object `S`, saved with `save()`;
  - `commit()` saves and re-renders;
  - one view function per page (`VIEWS`);
  - actions, change and input handlers wired through `data-act`, `data-chg` and `data-inp` attributes;
  - `openForm()` builds every modal.
- **Sync:** section "2b. sync" in the script. `SYNC_CFG` holds the Supabase project URL and public (anon) key. Sign-in uses Supabase Auth with Google (PKCE, no extra library); data goes through the Supabase REST API with plain `fetch`. Opened from disk, or with `SYNC_CFG` empty, the app works on this device only, as before.
- **Offline:** `sw.js` (service worker) keeps a copy of the page, icons and font; `manifest.webmanifest` and the icons let it be installed on a phone's home screen.
- **Forms** are handled in script rather than by the browser's form submission, so they also work where submission is blocked (for example inside a file preview).
- **Hosting:** GitHub Pages from this repository. Every change merged into `main` goes live within a minute or two.
- **Turning on GitHub Pages (once):** on github.com open the repository → **Settings** → **Pages** (left menu) → under *Build and deployment* set **Source** to *Deploy from a branch*, **Branch** to `main` and folder `/ (root)` → **Save**. After a minute the page shows the live address.

---

## 7. Decisions log

| Date | Decision |
|---|---|
| Nov 2026 | Renamed from "Life Dashboard" to **Pocketbook**. |
| Nov 2026 | Visual direction: dark night-glass look, accent-driven gradient, mono theme; no stickers, handwriting or childish animations. |
| 3 Dec 2026 | Planner on Home is an accordion of active lists; each list has "Show on Home". |
| 3 Dec 2026 | Budget page rebuilt from the Figma design as a fixed two-column layout; drag-to-reorder of cards removed. |
| 3 Dec 2026 | Colour for meaning only in Savings history (green/red); expense lists stay neutral. |
| 3 Dec 2026 | Gray theme removed. |
| 4 Dec 2026 | Savings uses one "+" with an Add money / Withdraw switch instead of two buttons. |
| 16 Dec 2026 | Phones: docked bottom bar with icons only, and a split Home header (greeting left, time right). Chosen from two options each. |
| 16 Dec 2026 | Paid bills and installments move below the unpaid ones. |
| 17 Dec 2026 | Budget rows get Move up / Move down in their edit dialog (like Planner), as the keyboard alternative to dragging. Small controls get a 24px hit area without growing visually. |
| 17 Dec 2026 | Installments show a faded, dashed checkbox in months with no payment due, instead of an empty gap. |
| 16 Dec 2026 | Swipe between pages on phones, ← / → keys on the laptop. No trackpad swipe, which already means Back/Forward in the browser. |
| 16 Dec 2026 | Phones: smaller page headers with the main action top right; the greeting leaves out the name. Everywhere: Settings/Profile titles match the other pages, and empty-state buttons are pills. |
| 16 Dec 2026 | Phones: Planner list items get a "⋯" menu and a drag handle; Calendar becomes a week strip plus agenda. Chosen from two options each. |
| 17 Dec 2026 | Bill and income forms drop the Description field. Descriptions saved earlier stay in the data (and backups), just hidden. |
| 17 Dec 2026 | The last 13px text (dialog descriptions, toast, empty states, Back link) moves to 14px, so text sizes are even everywhere. |
| 4 Dec 2026 | Installments get a paid checkbox, placed before the row and centred. |
| 4 Dec 2026 | Income and bill rows show the name only (no notes, no euro price). |
| 4 Dec 2026 | Planner categories become a fixed set with icons, picked from a dropdown. |
| 4 Dec 2026 | Challenges become separate small challenges (daily or weekly, with or without an end), shown as one row each. |
| 4 Dec 2026 | Future challenges go into an Upcoming section; weeks run Monday to Sunday. |
| 4 Dec 2026 | Consistent empty states on Home; the word "challenge" used everywhere. |
| 4 Dec 2026 | Navigation order: Home, Budget, Challenges, Planner, Calendar. |
| 4 Dec 2026 | Confetti stays multicolour. |
| 16 Dec 2026 | Hosted on GitHub Pages; the app file is now `index.html`. |
| 16 Dec 2026 | Sign-in limited to one personal Google account (Testing mode, sign-ups off, Email provider off, policy by email). Kept separate from the work Google account. |
| 16 Dec 2026 | Google sign-in and Supabase sync, local copy first. Conflicts: newest copy wins, the other is kept as a restorable backup. Sign-in screen reuses the PIN screen layout. |
| 17 Dec 2026 | Earlier versions kept in Supabase (at most one an hour, latest 50), plus a version saved right before Erase, Import, Load example and Restore. Settings → Sync → Earlier versions replaces "Restore previous copy". |

---

## 8. Roadmap and backlog

### Next

| Priority | Item | Notes |
|---|---|---|
| Medium | **Planner suggestions** | Suggest past items while typing, and "Add items from last time" when creating a similar list. Mock in Figma first. |
| Medium | **Partial weeks for weekly challenges** | A challenge starting mid-week gets a fair share of its weekly target for that first week. |

### Open questions

None right now.

---

## 9. Known limitations

- Sync keeps whole copies, not single entries: edits made on two devices while both are offline are not merged (see Conflicts in [Data and storage](#5-data-and-storage)).
- The Supabase free plan pauses a project after a week without any use; opening Pocketbook counts as use. If it pauses, restore it from the Supabase dashboard; the app keeps working offline meanwhile.
- The PIN lock is a privacy screen, not encryption.
- The old Claude artifact copy is not synced; use the GitHub Pages address.
- Calendar events keep their own colour; everything else follows the accent.

---

## 10. Hosting and sync setup

Done once. Nothing private goes in this repository: the Supabase URL and anon key are public by design, and the owner's email lives only in Supabase.

### 10.1 GitHub Pages
Repository → **Settings** → **Pages** → Source *Deploy from a branch*, Branch `main`, folder `/ (root)` → **Save**. Address: https://kingrat91.github.io/pocketbook/

### 10.2 Supabase project (free plan)
1. Create a project at supabase.com. Region close to you; save the database password in a password manager (the app doesn't need it).
2. **SQL Editor** → New query → paste and run (replace the email with yours here only, never in this repository):

```sql
create table public.pocketbook (
  user_id    uuid primary key default auth.uid() references auth.users on delete cascade,
  data       jsonb not null,
  changed_at bigint not null,
  updated_at timestamptz not null default now()
);
alter table public.pocketbook enable row level security;
revoke all on public.pocketbook from anon;
grant select, insert, update on public.pocketbook to authenticated;
create policy "Owner only" on public.pocketbook for all to authenticated
  using      (user_id = auth.uid() and auth.jwt() ->> 'email' = 'YOUR_EMAIL@gmail.com')
  with check (user_id = auth.uid() and auth.jwt() ->> 'email' = 'YOUR_EMAIL@gmail.com');
```

3. **Earlier versions** (added later; run as a second query, again with your email only here, in both places):

```sql
-- Older copies of each account's data. The app can only read them.
create table public.pocketbook_history (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users on delete cascade,
  data       jsonb not null,
  changed_at bigint not null,
  saved_at   timestamptz not null default now()
);
create index pocketbook_history_user on public.pocketbook_history (user_id, saved_at desc);
alter table public.pocketbook_history enable row level security;
revoke all on public.pocketbook_history from anon, authenticated;
grant select on public.pocketbook_history to authenticated;
create policy "Owner reads" on public.pocketbook_history for select to authenticated
  using (user_id = auth.uid() and auth.jwt() ->> 'email' = 'YOUR_EMAIL@gmail.com');

-- Saves one copy (skipping a copy that's already saved) and keeps the newest 50 per account.
create function public.pocketbook_keep_version(uid uuid, d jsonb, c bigint) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if exists (select 1 from public.pocketbook_history where user_id = uid and changed_at = c) then return; end if;
  insert into public.pocketbook_history (user_id, data, changed_at) values (uid, d, c);
  delete from public.pocketbook_history where user_id = uid and id not in (
    select id from public.pocketbook_history where user_id = uid order by saved_at desc, id desc limit 50);
end $$;
revoke all on function public.pocketbook_keep_version(uuid, jsonb, bigint) from public, anon, authenticated;

-- When the data changes, save the copy being replaced, at most once an hour.
create function public.pocketbook_history_trigger() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if old.data is distinct from new.data and not exists (
    select 1 from public.pocketbook_history where user_id = old.user_id and saved_at > now() - interval '1 hour') then
    perform public.pocketbook_keep_version(old.user_id, old.data, old.changed_at);
  end if;
  return new;
end $$;
revoke all on function public.pocketbook_history_trigger() from public, anon, authenticated;
create trigger pocketbook_history after update on public.pocketbook
  for each row execute function public.pocketbook_history_trigger();

-- The app calls this right before Erase, Import, Load example and Restore: save the current copy now.
create function public.pocketbook_save_version() returns void
language plpgsql security definer set search_path = '' as $$
declare r public.pocketbook;
begin
  if auth.jwt() ->> 'email' is distinct from 'YOUR_EMAIL@gmail.com' then raise exception 'Not allowed'; end if;
  select * into r from public.pocketbook where user_id = auth.uid();
  if found then perform public.pocketbook_keep_version(r.user_id, r.data, r.changed_at); end if;
end $$;
revoke all on function public.pocketbook_save_version() from public, anon;
grant execute on function public.pocketbook_save_version() to authenticated;
```

   Without this step Pocketbook still syncs; Earlier versions then only shows the copy kept on this device.

4. **Project Settings → API**: copy the Project URL and the anon / publishable key into `SYNC_CFG` in `index.html`. Never use the `service_role` / secret key.

### 10.3 Google sign-in
1. In Google Cloud Console, signed in with the **personal** Google account (not the work account), create a project "Pocketbook".
2. **Google Auth Platform** → Get started: app name Pocketbook, External. Under **Audience** keep the status **Testing** and add your own Gmail as the only test user.
3. **Clients** → Create client → *Web application*, name "Pocketbook web". JavaScript origin `https://kingrat91.github.io`; redirect URI = Supabase's callback URL (`https://<project>.supabase.co/auth/v1/callback`). Leave "AI-powered agent" unticked.
4. In Supabase, Authentication → Sign In / Providers → **Google**: enable, paste the Client ID and Client secret, Save. Turn **Email** off (Google is the only way in).
3. Supabase → Authentication → **URL Configuration**: Site URL and Redirect URLs = `https://kingrat91.github.io/pocketbook/`.

### 10.4 Locking it to one account
Three locks, any one of which keeps others out:
- Google consent screen in Testing mode with only you as a test user.
- After your first successful sign-in: Supabase → Authentication → Sign In / Providers → turn off **Allow new users to sign up**. (Done.)
- The row-level security policies above only answer to your email.

**Adding someone later:** add their Gmail as a test user in Google, turn sign-ups back on (or invite them under Authentication → Users), and add their email to the policies and to `pocketbook_save_version`. Each account gets its own separate Pocketbook; nothing is shared between accounts.

### 10.5 Phone
Open the address in Chrome on Android, sign in first, then ⋮ → **Add to home screen** → **Install** (or **Install app**). It opens full screen with the Pocketbook icon and shares the sign-in with Chrome.

