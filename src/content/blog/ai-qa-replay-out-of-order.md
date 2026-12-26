---
title: "How a tester can reproduce an intermittent bug with two train tickets"
description: "Turn a vague report about fast clicks into a repeatable sequence of requests and replies, with a control run and a defensible bug report."
pubDate: "2026-12-27"
ai: {"kind": "roles"}
tags: ["AI", "QA", "Testing"]
featured: false
draft: false
summaryZh: "把“切得快就错”改写成可重放的收发顺序。做一份带对照组、预期和失败证据的测试作品。"
---

“I chose the nine o'clock train. Why have I got a ticket for the eight o'clock one again?”

In the screenshot forwarded by support, the nine o'clock departure is highlighted. The fare underneath is 40 yuan. It's hard to tell whether anything went wrong. What if the two trains cost the same?

For a first testing portfolio piece, draw that imaginary screenshot. Make a local mock-up that lets you switch departures and look up fares. Leave out bookings and payments. Call the eight o'clock train A and give it a 40 yuan fare. Train B leaves at nine and costs 65 yuan. All the times and replies below are invented test fixtures.

## Hold on to both replies

Two sticky notes can play the server. Select A, record “request 1, A,” and put the reply “40 yuan” face down. Select B, record “request 2, B,” and put a second note marked “65 yuan” face down. Whenever a reply arrives, the screen erases the price and writes the number it just read. That's a deliberate flaw in our mock-up.

Turn the first note over, then the second. At the end B is selected and the fare is 65. Set the notes up again. Click the trains in the same order but turn over the second note first. Wait until 65 appears on the screen, then turn over the first. Now you can take the screenshot from the opening paragraph.

On the test page, build two manual controls called “Release reply 1” and “Release reply 2.” Picking a train registers a request. Pressing a release button completes that particular mock request. Begin each run with a blank screen, disable automatic refresh and clear the previous requests. Once you control which reply comes back first, the next tester doesn't have to practice clicking as fast as you do.

| Elapsed | Action | Selected | Faulty fare display |
| --- | --- | --- | --- |
| 0 ms | Send request 1 | A | Looking up fare |
| 100 ms | Send request 2 | B | Looking up fare |
| 300 ms | Reply 2 brings the fare for B | B | 65 yuan |
| 800 ms | Reply 1 brings the fare for A | B | 40 yuan |

The 800 ms makes the sequence easy to read. You could wait five minutes to turn over the first note and still expose the flaw. If a fix cancels request 1, let the test controls show that cancellation. Otherwise a tester could wait for a reply that will never arrive and file a fresh timeout bug.

## What else can come out of the report?

Ask an AI assistant to draft a ticket from the table. Give it one constraint. Put any conclusion the table can't support under “Needs investigation.” Check the draft against these four entries.

- Record the environment. Local fare demo v1, clean page, simulated replies, auto-refresh off. Attach both fares and instructions for the release buttons.
- Select A, select B, release reply 2, wait for 65, then release reply 1. Watch the screen after that last action, too.
- B should stay selected with a fare of 65 yuan. Instead B stays selected while the fare changes from 65 to 40. Attach two frames matched to the last two timestamps.
- The demonstrated impact is a display of another train's fare. Leave the payment amount, ticket issued and frequency in production open. The demo never went that far.

Watch for the sentence “The server calculated the fare incorrectly.” Each reply identifies its train and carries the correct price. Next, inspect how the display decides whether a reply still belongs to the active selection. A real system may also cache results or retry requests. The paper exercise alone can't establish what caused that passenger's complaint.

## A fix that can slip through

Click A then B again. This time release 1, then 2. B is already highlighted when the first reply arrives. “Looking up fare” is fine. Showing A's 40 yuan even briefly before 65 replaces it is a failure. A test that checks only the last frame would give that version full marks. Add a column for the allowed display immediately after each release.

Now make both fares 40 yuan. The opening screenshot finally has a second plausible explanation. Keep the request IDs in the test environment. Add a test-only origin label beside the price or inspect the demo's event log to see which reply last wrote the value. When the interface can no longer show the difference, you need a different way of observing it.

At an interview, hand the release controls to the person reviewing your work. If they leave the first sticky note face down, ask when the product should be allowed to take down “Looking up fare.”

## Sources

- [Mozilla Bug Writing Guidelines](https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html)
- [React on out-of-order responses and race conditions](https://react.dev/reference/react/useEffect#fetching-data-with-effects)

## Reflections

“Could you try again?” is easy to type in a support ticket. Hand over those two sticky notes and you may save the passenger one more request to try again. They have a train to catch.

## A question to consider

The passenger selects A, B, then A. The first lookup for A finds a 40 yuan fare. By the third lookup only 50 yuan tickets remain. In what order would you release the replies to expose a flaw in checking the train ID alone?
