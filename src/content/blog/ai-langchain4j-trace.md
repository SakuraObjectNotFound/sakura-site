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
Search a model number, quote a price, wait for approval and cancel. Give the steps one order ID and each model call its own request ID. After restart verify the quoted product, then check reserved stock after cancellation. Cache hits and business outcomes can now be traced independently.

Start with a paper order. O7 requests three S3 chairs from a stock of ten. The sample price is 80 yuan each, so the quote is 240. A quote holds no stock. Approval reserves the chairs. Cancellation releases only the quantity held.

| O7 event | Units available | Evidence |
| --- | ---: | --- |
| Search S3 and issue a quote | 10 | Model, unit price and a distinct request ID for each call |
| Restart while awaiting approval | 10 | Recovery still shows O7, S3 and 240 yuan |
| Approve and replay the same decision | 7 | A single reservation of three chairs |
| Cancel and resend the cancellation | 10 | A single release of three chairs |

These are acceptance criteria for the application. Even on a cache hit, use the order ID to check how often stock was reserved.

Section dates refer to the 2026 announcement or paper version. The exercises are our own proposals for testing the ideas on specific tasks.

<span id="case-ai-release-langchain4j-1-11-0"></span>

## 02-04 · Testing hybrid retrieval with a product identifier

LangChain4j 1.11.0 added hybrid search to the Elasticsearch integration on February 4. A query combining a model number with a fault description gives the lexical and semantic paths different work to do.

### A one-digit difference

Prepare three service notes. One names the exact model, one paraphrases the symptom and one covers a similar model. Run the identifier, symptom and combined query separately. Record candidates from each path, merged ranks and document IDs.

Change one digit in the part number and keep the fault description. An unchanged winner warrants checking how the analyser tokenised the number.

<span id="case-ai-release-langchain4j-1-22-0"></span>

## 10-08 · Attributing a prompt-cache hit to the right request

LangChain4j 1.22.0 added automatic prompt caching and cache TTL support to its Anthropic integration on October 8. Similar-looking templates alone do not establish a billed cache hit.

### Change the first character

Send a fixed-prefix request, one that changes only the final question, and one with a changed prefix. Record model, prefix revision, write and read usage, and timestamp. Include elapsed time when testing expiry.

Repeat a prefix, then change its first character. Keep provider-reported cache counts. A faster second response alone proves little.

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

Use an in-memory seat table in place of an external order. Run a rejected request, a successful approved request and a cancellation after reservation. Reset availability before each run. Assign each run its own trace ID to link its reservations and releases.

Start each run with ten free seats and request three. Denial should leave ten free and successful booking seven. In the third run, send two cancellation requests against the same reservation. The count should rise from seven to ten with exactly one effective release.

## Sources

- [2026-02-04 · langchain4j 1.11.0](https://github.com/langchain4j/langchain4j/releases/tag/1.11.0)
- [2026-10-08 · langchain4j 1.22.0](https://github.com/langchain4j/langchain4j/releases/tag/1.22.0)
- [2026-07-17 · langchain4j 1.18.0](https://github.com/langchain4j/langchain4j/releases/tag/1.18.0)
- [2026-12-10 · langchain4j 1.25.0](https://github.com/langchain4j/langchain4j/releases/tag/1.25.0)

## Reflection

Reserve three chairs and cancel once. Ten available again. Cancel a second time and, if the screen says thirteen, I’d love to know where they were hiding the extras. The screen can tell me “cancelled” twice. The warehouse only needs to put the chairs back once.

## A question to consider

Order O7 requests three of the ten chairs. The reviewer clicked once, but a retry delivered the approval twice. Before any cancellation, O7 shows just four chairs left. Which two records could distinguish two effective approvals from two reservations on a single approval?
