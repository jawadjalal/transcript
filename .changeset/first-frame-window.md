---
"captain-transcript": patch
---

A long thread mounts only a window of rows on the first frame. The scroller was measured before the injected CSS landed and taken as tall as the whole thread, so 10,000 rows mounted once and the first frame came 32 s after load; it now comes in about 0.3 s.
