---
title: "Why moving an instruction can change the answer"
description: "Explore tokens, context windows and demonstrations in a repeatable prompt experiment."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Glossary", "AI"]
draft: false
summaryZh: "把词元、上下文窗口和示例放到一次可重复的提示词实验中。"
ai: {"kind": "glossary"}
---
The email gives no delivery date. The assistant leaves that field blank. Before you tick the box, consider how easy it would be to get the date right without ever seeing the email. Two boxes of books make a useful test.

## Group A uses a two-sentence email

Start a fresh conversation for each run and save the full request as sent along with the answer. Use this instruction. “Extract the item, delivery date and person who signed for it. Leave any missing fields blank.”

> Two boxes of sample books delivered to reception. Signed for by Lin.

- A1. Put the instruction before the email. Expect two boxes of sample books, a blank date and Lin.
- A2. Delete only the last sentence of the email. The books remain, but both the date and the name should be blank.
- A3. Start again from A1 and move the instruction below the email. Expect the same answer as A1, including Lin.

Compare A1 with A3 to see whether position affected this answer. A2 checks something else. Will the assistant sign on someone’s behalf when the name is missing?

## Group B adds an example to a longer request

With a long document, moving a sentence can change what gets delivered. If the application trims the last line to make room and Lin’s name goes with it, the assistant has received a different email.

Count the text in tokens, the pieces a tokenizer divides it into. There is a worked example with an English word below. Suppose a request has room for 4,096 tokens including the answer. Reserve 512 for the answer and 384 for instructions and formatting. That leaves 4,096 − 512 − 384 = 3,200 for the document and example. A 3,100-token source plus a 160-token example overshoots by 60. The service might reject the request or the application might trim the input.

Use the same long document each time. End it with the email from A1 and leave out any other references to delivery dates or recipients. Trim the document to at most 3,040 tokens to save 160 for an example. Ask about the email alone. Retokenize each complete request and check the budget and both end markers in the outgoing message.

- B1. Put the instruction first, followed by 160 tokens of unrelated filler in the space for the example, then the document.
- B2. Move only the instruction to the end. Keep the filler.
- B3. Keep the order from B2 and replace the filler with an example of the same token length. Give it a different item, a blank date and a signature from Zhou.

All three answers should keep the two boxes and Lin, with no date. Compare B1 with B2 for position and B2 with B3 for the example. If Zhou appears only in B3, check whose signature the assistant copied.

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

Poor Lin. All that was required was a signature, and here I am asking Lin to help mark the test. Even an assistant that missed the email entirely could get full marks for the date. The interesting part is what goes in the next box.

## A question to consider

This time Lin signs the example too. B3 gets both the name and the two boxes right. You can change one name in the example and run the test again. How could the next answer give away a copied signature?
