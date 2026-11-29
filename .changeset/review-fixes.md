---
"captain-transcript": patch
---

Fixes from an independent review:
- Scrolling up through rows that hadn't been measured kept your place; the jump came from comparing against 0 instead of the row's estimate.
- Rows are watched for size again after a remount (StrictMode, Activity, Fast Refresh).
- `fromUIMessages` no longer writes into useChat's messages, so the tool input sent back to the model stays as the model wrote it.
- A stopped run's last turn stops reading as working once another turn follows.
- The live log only adds lines; earlier lines aren't re-read. `useAnnouncements` now returns `{ id, text }` items.
- Moving a plan step past the top or bottom no longer steals focus from the next new step.
- A drag after removing a step lands where the cursor is.
- A denied or still-streaming tool call no longer shows exit 0.
- PageUp and PageDown inside a code region or a field are left alone.
- Copy and copy-link only say "Copied" when the copy worked.
