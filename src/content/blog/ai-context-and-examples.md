---
title: "Why moving an example can change the answer"
description: "Explore tokens, context windows and demonstrations in a repeatable prompt experiment."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Glossary", "AI"]
draft: false
summaryZh: "把词元、上下文窗口和示例放到一次可重复的提示词实验中。"
ai: {"kind": "glossary"}
---
Put “leave absent dates blank” at the top of a page and ask about an undated email. Move only the rule to the end. Then add a worked example with an empty date. Save each complete input and answer. Check what reached the model before judging compliance.

Start with a short control. Ask for the item, delivery date and person who signed for it. Leave the date blank if it is missing.

> Two boxes of sample books delivered to reception. Signed for by Lin.

Expect two boxes of sample books, a blank date and Lin. Delete the last sentence and try again. The name should now be blank too. Restore the original email and move just the instruction to the end. If the first and third runs both leave the date blank, check that both kept Lin. Scoring only the date could reward a missing sentence.

## Test length and position separately

With one tokenizer, assume a 4,096-token window, 512 reserved for output and 384 for instructions and message formatting. That leaves 3,200 for material. A 3,100-token source plus a 160-token demonstration exceeds the allowance by 60. A service may reject the request or an application may trim the input.

Trim the source to at most 3,040 tokens first, leaving 160 tokens free in both conditions. Use equal-length filler and vary only the rule position. Then fix the position and swap the filler for the demonstration. Retokenize each complete request to check the budget and verify that both end markers were sent.

<span id="case-ai-glossary-what-is-a-token"></span>

## What a token counts and why tokenisers can disagree

A token is a unit produced by a tokenizer. It may be part of a word or include a preceding space. Use the intended model’s tokenizer to estimate a budget.

For a paper exercise, suppose vocabulary A splits bookshelf into book and shelf, while vocabulary B has an entry for bookshelf. A produces two tokens and B produces one. These are invented vocabularies for the exercise. To estimate an actual request, use the target tokeniser and account for the prompt, prior messages and tool definitions.

[Sennrich et al. · 2015-08-31](https://arxiv.org/abs/1508.07909v1)

<span id="case-ai-glossary-context-window-position"></span>

## A context window has both a size and a reading order

The context window limits how many tokens a model can process at once. A document can fit while a decision buried in its middle goes unnoticed.

Prepare six similar-length meeting notes. Move the only sentence giving Thursday as the pilot deadline to the start, middle and end. Ask the same deadline question and keep the other text and scoring rule fixed. Record correct answers for each position. The paper studies position effects; these three trials investigate your own document.

[Lost in the Middle · 2023-07-06](https://arxiv.org/abs/2307.03172v1)

<span id="case-ai-glossary-prompt-demonstrations"></span>

## What an example communicates in a prompt

A demonstration pairs an input with a desired output in the prompt. Change one field and see which pattern the model follows.

To convert “sent on Monday, tracking number pending” into a service record, say to return null for a missing number and include an example with a made-up number in the expected format. Test with another message containing only a dispatch date. Check whether the model copied the demonstration number into the result.

[Instruction-Following Eval · 2023-11-14](https://arxiv.org/abs/2311.07911v1)

## Reflection

I’d put Lin next to the blank date on the checklist. The email never gives a date, so a blank is right. Lin’s name is there in black and white, right at the end. That gives me a way to check whether the last line survived.

## A question to consider

You add a worked example. The date is still blank but Lin has disappeared. Which part of the recorded request would you inspect, and what words would you look for?
