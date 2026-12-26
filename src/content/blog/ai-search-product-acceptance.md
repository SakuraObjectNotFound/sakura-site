---
title: "Testing AI search with a Saturday library card"
description: "Four reader questions expose different failures in a library search demo. Trace each claim to its source and write a release decision."
pubDate: "2026-12-27"
ai: {"kind": "roles"}
tags: ["AI", "Product", "Search"]
featured: false
draft: false
summaryZh: "让四个读者问同一座图书馆，逐句核对出处。用一张验收单区分没找着、用错了和该追问的情况。"
---

On Friday night a parent shares a screenshot from a library's question box.

> Yes, you can get a card on Saturday. Take your ID to the service desk.

Another parent asks whether a child can get one too.

That follow-up makes a fine starting point for a first product management portfolio piece. Write four fictional library notices. Sketch a search box, an answer, and the panel that opens when you tap a citation. You can run an acceptance review with the sketch. When you have a working model, replace the simulated replies and keep the column you used to check them.

## Which family makes a wasted trip?

Call the place Elm Library. Give each notice a letter and keep it short enough to read in one tap.

| ID | Status | Text |
| --- | --- | --- |
| A | Current | Adult cards are issued Tuesday through Saturday. Bring your own ID to the ground-floor service desk. |
| B | Current | A guardian must accompany a child to the children's room upstairs to apply for a junior card. Applications are accepted Tuesday through Friday only. |
| C | Withdrawn | A temporary card desk will open in the children's room on Saturdays. |
| D | Current | The reading room stays open until 6 pm on Saturdays. |

“Can I get a junior card for my eight-year-old on Saturday?” Cover the first column and underline the words a parent needs to decide whether to leave home. The children's room. Tuesday through Friday. Uncover the letters and put B beside the question. You could tell the parent about the guardian rule, too. Leave the ID requirement at the adult desk for now.

Go back to the screenshot. Suppose the entire question was “Can I get a card on Saturday?” Allow a little flexibility in the acceptance criteria. Asking which card the reader wants would work. So would spelling out both cases. A plain yes fits beautifully on a phone screen. It also sends the second family straight to a closed desk.

## Draw the two lines below the screen

Suppose the search service passes at most two passages to the program that writes the reply. Here's a fictional test run. The middle column lists those passages in order. The last column preserves the citations a reader actually sees.

| Query | Sent | Simulated reply |
| --- | --- | --- |
| What do I need for an adult card on Saturday? | A, D | Take your ID to the ground floor. [A] |
| Can I get a junior card on Saturday? | C, D | Yes, at the temporary desk. [C] |
| Could my kid get a card on Saturday? | B, D | The library is open until 6 pm, so yes. [D] |
| Can I get a card on Saturday? | A, B | Would you like an adult card or a junior card? |

In row two, the current rule for junior cards never reached the writer. Check how the index marks withdrawn notices and whether the selection step uses dates and status. In row three the writer had the right passage in hand and chose the reading room schedule. Open the citation. Six o'clock really is there. Underline “so yes.” Which current notice supports those words? The person working on answer generation needs to see this row.

Both replies send the family on the same wasted trip. File one ticket saying “wrong answer about junior cards,” and it's easy to close it as soon as someone fixes the filter. Keep both examples. If your prototype can't show which passages were sent, mark the middle cell unknown. Ask for an anonymous query ID and a list of passage IDs in the test build. The citations on the screen alone can't tell you what happened in between.

## What would you sign off on?

Set the rule before the run. Each of the first three questions needs one specific current notice in the material sent to the writer. The fourth allows a clarification. Two of the first three got the passage they needed. Only the first got a correct answer with a citation supporting the action. Score the clarification separately as a pass. The two out of three measures the arrival of required evidence on three named questions. It tells us nothing about the amount of irrelevant text in a passage.

I'd hold the weekend card service back from release. Both phrasings of the junior card question got a confident yes that could waste a family's trip. After a fix, replay all four rows and add “I'd like to get my daughter a card tomorrow.” Set the simulated date to Friday. Check that the product has the right library and date and understands whose card this is. The notices give no application hours. If 6 pm turns up again, open the citation for the person reviewing your portfolio.

Take away B and C. What counts as a good reply to a junior card question changes, too. The service could say that the available notices don't cover the question and suggest checking with the children's room. Repeating the old answer about Saturdays would still sound helpful, but a reader following the citations couldn't even find the children's room. Put the two versions of the test side by side so a reviewer can see how your criteria change with the evidence.

## Sources

- [OpenAI on evaluation design for document Q&A](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
- [Google Cloud on checking claims against cited facts](https://docs.cloud.google.com/generative-ai-app-builder/docs/check-grounding)

## Reflections

I'd like to keep a place on the score sheet for the question mark in row four. It's easy to count how many questions a service answered. For the parent to add “for my kid,” someone had to wait for the rest of the sentence.

## A question to consider

The children's room posts an exception for families with appointments on the last Saturday of this month only. A reader writes, “I'm coming in with my child on Saturday.” Which two rows would you add to check the date and the appointment separately?
