---
title: "Following one order through four LangChain4j changes"
description: "Inspect retrieval, caching, recovery and compensation from product lookup to cancelled approval."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI News", "langchain4j"]
draft: false
summaryZh: "从商品检索到审批取消，核对缓存、恢复和补偿各自留下的记录。"
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://github.com/langchain4j/langchain4j/releases/tag/1.25.0", "publisher": "langchain4j"}
---
When should two requests for the same order count twice? If a customer searches twice, I want two entries in the timing log. If an approval arrives twice, the warehouse should reserve stock just once.

Start with a paper order. O7 requests three S3 chairs from a stock of ten. The sample price is 80 yuan each, so the quote is 240. A quote holds no stock. Approval reserves the chairs. Cancellation releases only the quantity held.

| O7 event | Units available | Evidence |
| --- | ---: | --- |
| Search S3 and issue a quote | 10 | Model, unit price and a distinct request ID for each call |
| Restart while awaiting approval | 10 | Recovery still shows O7, S3 and 240 yuan |
| Approve and replay the same decision | 7 | A single reservation of three chairs |
| Cancel and resend the cancellation | 10 | A single release of three chairs |

Keep O7 on every record and give each model call its own request ID. That lets you trace which call reused earlier work and which approval actually took three chairs out of circulation.

The four LangChain4j releases below are dated by their 2026 announcements and arranged in the order of the transaction. The rules for O7 belong to this exercise.

<span id="case-ai-release-langchain4j-1-11-0"></span>

## 02-04 · Testing hybrid retrieval with a product identifier

LangChain4j 1.11.0 added hybrid search to the Elasticsearch integration on February 4. A query combining a model number with a fault description gives the lexical and semantic paths different work to do.

### A one-digit difference

Suppose the customer adds, “The back of my last S3 chair wobbled.” Supply three repair notes. A reads “S3, loose armrest”, B “unstable backrest” and C “S8, chair back wobbles”. Search for “S3”, “shaky backrest” and “S3 chair back wobbles”. Record the note IDs returned for matching words, those returned for similar meanings and their order after merging the lists.

Change one digit in the part number and keep the fault description. An unchanged winner warrants checking how the analyser tokenised the number.

<span id="case-ai-release-langchain4j-1-22-0"></span>

## 10-08 · Attributing a prompt-cache hit to the right request

On October 8, LangChain4j 1.22.0 added automatic prompt caching and TTL support to its Anthropic integration. If several requests begin with the same product manual, the service may be able to reuse work on that opening section. TTL stands for time to live, the lifetime of the cached entry.

### Change the first character

Send the manual and ask for the price of one S3. Keep the manual intact and change just the question at the end to “How much for three?” Keep that question for the third request and change only the first character of the manual.

Next to each request ID record the model, manual version, time sent and cache writes and reads reported by the provider. Look for a cache read before crediting caching for a faster second response. To check expiry, also compare the gap between requests with the configured lifetime.

<span id="case-ai-release-langchain4j-1-18-0"></span>

## 07-17 · Resuming an approval workflow after a restart

LangChain4j 1.18.0 added crash-resilient suspension and resumption for human-in-the-loop agents on July 17. A useful test connects the waiting state, the approval decision and the subsequent action.

### One approval delivered twice

Use an action that only appends to a local test record. While the process awaits approval, terminate it. Resume the same workflow ID and submit the same decision twice. Count decisions, resumed steps and writes.

For a duplicate approval, look for two deliveries, one effective decision and one business write. Count each separately to expose replays.

<span id="case-ai-release-langchain4j-1-25-0"></span>

## 12-10 · Testing compensation when an approved tool call is cancelled

LangChain4j 1.25.0 added tool-call approval and policies to AI Services on December 10. The release also covers compensation on cancellation and rethrown errors. Approval, execution and compensation each have state.

### Two cancellations and one reservation

Return to O7 and use an in-memory inventory table disconnected from the real warehouse. Try three runs, one with approval denied, one approved and completed, and one cancelled after reservation. Use a fresh trace ID to join the reservations and releases for each run.

Start each run with 10 chairs available. A refusal leaves 10, a completed order leaves 7. In the third run send two cancellations after reservation. Availability should go from 7 back to 10, with a single entry returning three chairs. Reversing that earlier reservation is the compensation in this example.

## Sources

- [2026-02-04 · langchain4j 1.11.0](https://github.com/langchain4j/langchain4j/releases/tag/1.11.0)
- [2026-10-08 · langchain4j 1.22.0](https://github.com/langchain4j/langchain4j/releases/tag/1.22.0)
- [2026-07-17 · langchain4j 1.18.0](https://github.com/langchain4j/langchain4j/releases/tag/1.18.0)
- [2026-12-10 · langchain4j 1.25.0](https://github.com/langchain4j/langchain4j/releases/tag/1.25.0)

## Reflection

Ten chairs in the warehouse. Two cancellations later, the stock sheet says thirteen. If I have to do the count, I’ll take the first ten. The person who wrote the cancellation code can go and find the other three.

## A question to consider

O7 orders three chairs. Stock drops from ten to four. There are no other orders. The log shows two “approval received” entries and two reservations of three chairs each. The reviewer remembers a single click. Can those four lines prove a double click? What else do you need from the approval service?
