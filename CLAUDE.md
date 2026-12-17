# Working on Pocketbook

Read README.md (product, setup) and DESIGN.md (design rules) before changing anything.

## How Ana works
- Browser only: github.com and Claude Code on the web. No GitHub Desktop.
- Every change goes in a pull request with a short, clear name; Ana reviews and merges it.
- Ask before anything long or costly. Ask instead of guessing.
- Keep verification light: at most one screenshot per change.
- Don't change the design direction without showing two options side by side first.
- Update README.md / DESIGN.md when features, rules or setup change.
- Walk Ana through outside services (Supabase, Google Cloud) one step at a time, in plain words.

## Privacy (public repository)
Never put Ana's email, secret or service-role keys, or any of her data in a file, commit or pull request. The Supabase URL and publishable key in `SYNC_CFG` are public by design.

## One topic per chat
- Keep each session to one topic (for example "phone layout", "data history").
- When the work moves to a different topic, or the chat gets long, say so and offer to start a new session. Start it with a handoff that covers: current state, what's done, what's next, open questions, and these rules.
- Other sessions may be changing index.html at the same time: start from the latest `main`, keep changes to the area of your task, and update from `main` before opening a pull request.
