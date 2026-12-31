---
name: check-a-live-page
description: Take pictures of a deployed public page on a desktop and a phone size and compare them with what was asked for. Use after a deploy or when someone reports that a page looks wrong.
---

# Check a live page

1. Make sure the address is public. `localhost`, private addresses and pages behind a login cannot be opened.
2. Call `web_screenshot` twice for the address: once with the viewport 1440 by 900, once with 390 by 844. Add `fullPage: true` when the change is further down the page.
3. Call `web_read_url` for the same address when the wording matters. It shows the text that is really on the page.
4. Compare with the request: is the new part there, is text cut off, does something overlap, is an old version still served?
5. Report what is right and what is not, with the link of each picture. If the pictures cannot be viewed in this session, give the links and say that nobody has looked at them yet.

A page that still shows the old version may be cached. Check once more after the deploy has finished before changing code.
