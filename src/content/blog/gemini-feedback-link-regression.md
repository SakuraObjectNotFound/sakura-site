---
title: "How six links on this site became a blind review exercise after a Gemini interview"
description: "Google described how engineering feedback reaches model development. A real navigation issue here shows how to turn a complaint into a repeatable test."
pubDate: "2026-12-26"
firstPublished: "2026-12-26"
ai: {"kind": "news", "eventDate": "2026-12-22", "source": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/", "publisher": "Google"}
tags: ["AI News", "Gemini", "Evaluation", "Testing"]
featured: false
draft: false
summaryZh: "Google 分享了工程师反馈怎样进入模型迭代。用本站一次真实的导航问题，演示如何把一条抱怨变成可以盲测、复查和长期保留的任务。"
---

Open the role exercises, choose Java backend engineer and follow the link. The page loads. The title looks right. A test asking only whether the link works would award full marks.

I checked the 757 HTML pages built from the December 22 edition of this site. Across 33,811 internal link occurrences, six pointed to retired articles. That was three roles in two languages. Permanent redirects handled those visits. The surprising part came afterwards. An identifier meant for old bookmarks could put a new visitor into a discussion from before the merger.

## What behaviour should the feedback change?

In an interview published on December 22, Google’s Melvin Johnson described daily blind tests and the conversion of observed failures into subsequent training tasks for Gemini. He also said more than 100,000 Google engineers had moved to an agent-first workflow. That figure describes internal adoption. Accuracy on a particular task needs its own measurement.

I borrowed the feedback-to-task idea. The exercise below uses this site’s code and hand-written criteria. Google’s internal test set played no part.

## Two valid ways to reach one lesson

I prepared three inputs. An old bookmark, a link from the new Chinese directory and a link from the English directory should all reach the same section. The bookmark has the additional job of restoring its discussion.

| Entry | Expected destination | Discussion |
| --- | --- | --- |
| Old bookmark | One redirect to the role section | Original exercise |
| Chinese directory | Direct link to the Chinese section | Guide |
| English directory | Direct link to the English section | Guide |

Read the end of the Java URL in two parts. The browser scrolls to the section named by `#case-ai-roles-java-integrator`. The site uses `?from=ai-roles-java-integrator` to identify the old exercise and select the discussion and saved record. All three visits can finish with HTTP 200, meaning the page was served successfully, and still show different comments.

You can test part of this without an old bookmark. Copy the Java section URL and insert the full `?from=…` string above just before the `#`. The result should end in `?from=ai-roles-java-integrator#case-ai-roles-java-integrator`. Open both versions and compare the discussion links at the foot of the page. This checks how the page handles the parameter. The redirect from the old URL needs a separate test.

## Score two anonymous patches

Put the author names and change descriptions aside. Give reviewers the same bookmark and current directory alongside two proposed outcomes.

- A sends role links to the start of the guide. The redirect disappears. Readers still have to locate the right role.
- B links to the role’s fragment and keeps the server rule for historical visits.

Score observable actions. Does the link land on the relevant section? Does each language lead to the right edition? Can the old bookmark recover its discussion? A final-URL check gives A and B the same score. The section check separates them.

This site uses B. Follow a role from the [role exercises](/ai/roles/) and compare it with the [Java section](/blog/ai-joint-review/#case-ai-roles-java-integrator). Look for the fragment in the address bar. To check a saved link, open the old bookmark and inspect the earlier discussions at the end.

## Keep an unfamiliar entry point in reserve

All six links came from one component. Showing a developer five and keeping the sixth for a blind test gives most of the answer away. I treat the whole group as one case and reserve an old RFC link in the Reading Room. The path, article type and discussion prefix all change. The principle needs to work again under those conditions.

This was a navigation regression test. A comparison between two coding assistants would also require the same starting commit, equivalent test access and scoring rules written before seeing either output.

## Interview

[Google · Melvin Johnson · 2026-12-22](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/)

## Reflection

I’d leave a message in the test copy of the old thread. “We’re one pair of chopsticks short at the window table.” My bookmark opens the right Java section with the right heading, but where are the chopsticks? Before I give all six links full marks, I’d better check which table I’m at.

## A question to consider

My old bookmark takes me to the message about the chopsticks. The new role page takes me to the same table. Both links land on the Java section. Lay the two addresses side by side. Can you circle the bit that should appear only once?
