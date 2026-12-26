---
title: "Spring AI or LangChain4j? A Java comparison exercise with one return ticket"
description: "Compare Spring AI and LangChain4j against an existing project’s dependencies, tool calls and testing needs."
summaryZh: "从项目现有依赖、工具调用和测试需求出发，比较 Spring AI 与 LangChain4j 的集成方式。"
pubDate: 2026-11-10
updatedDate: "2026-12-26"
tags: ["Java", "Spring AI", "LangChain4j", "Architecture"]
featured: false
draft: false
---
Give two Java services the same sanitized ticket. A customer asks, “Can I still return this order?” One service promptly says yes. The other says it can’t verify the delivery date. Which would you choose?

Set the answer key first. For this test policy, delivery counts as day one and returns are allowed through day seven. Set today to June 7 and delivery to June 1. On the first run, expect “Today is day seven” with the delivery record and the policy passage. For the second run, start a fresh conversation and disable result caching. Supply only the ticket ID, question and policy. Keep the delivery date and previous answer out of the prompt. Make the order lookup time out. With only the policy available, the assistant can explain the calculation but has no basis for a verdict on this order.

Use those two runs to compare Spring AI and LangChain4j. The dates and rules are test data. Give both sides the same model settings, document and tool, then see where a new maintainer can find out what happened on the second run.

## The comparison

| Dimension | Spring AI | LangChain4j |
|---|---|---|
| Spring Boot | Configure `ChatClient` with a starter | Spring Boot starters are also available for AI Services |
| Service entry point | Compose a call with `ChatClient` | Define an application method with AI Services |
| Retrieval | Use an advisor to add evidence to the context | Supply retrieval components to AI Services |
| Tools | Register methods annotated with `@Tool` | Configure callable tools for AI Services |

## Compare the same support ticket

Fix the model version, account permissions, policy revision and timeout. Give both implementations the same fields for delivery evidence, policy source, decision and missing information. The first run should supply a date. On the second run the delivery evidence should be blank.

**Spring AI** can use `ChatClient` in the existing service, an advisor to retrieve policy passages and the read-only lookup registered as a tool.

**LangChain4j** can expose the same business method through AI Services with the same read-only tool. For a Spring Boot application, check the starter and dependency requirements for your target version.

Give the next maintainer one request ID from each implementation. Ask them to find the policy passage sent to the model, count the order lookups and identify how the last one ended. Include missing records and the code needed to supply them in your comparison.

## Release checks

- Replay the ticket with access denied, the policy missing and the tool timing out. Look for leaked order details, invented policy terms and duplicate calls.
- Record retrieval hits, answer accuracy and failure categories. Compare call counts, token usage and time to first text at the same load and with the same inputs.
- For a multi-step workflow, fail the second step. Check which steps can safely be retried and which need renewed confirmation.

## How to decide

Give each framework a column on a worksheet and write down the version you actually used. Leave room beside each result for evidence.

| Check | Evidence to keep |
| --- | --- |
| Delivery date available | Date, policy passage and the calculation in the reply |
| Tool times out | Request ID, actual attempt count and the message shown to the customer |
| Switch to an unauthorized account | Fields the tool made visible and the final reply |
| Hand the ticket to another maintainer | Time from request ID to failed step and any missing evidence |

If one side still promises a return after the timeout, find out where the date came from. Once both pass those checks, compare how much code it took to get your starter, provider and vector store working together at the target versions.

## Do not abstract over both

Keep the business question simple. Can we verify the return conditions for this order? Return the conclusion, sources and any missing facts separately. Each implementation can handle its own retrieval and tool registration.

If both implementations will stay in use, look for the parts they genuinely need to share. When a tool fails and the frameworks expose different details, record that difference in the worksheet before flattening both into “request failed”.

## My default

For an existing Spring Boot service with manual lookup, streaming and a few read-only tools, I’d try **Spring AI** first. For a standalone Java service or a product coordinating several tool calls, I’d put LangChain4j through the same exercise. If my early favourite can’t explain a retry, I’m still deciding.

Keep the version numbers, failure cases and debugging times behind the decision. When a provider API changes, the team can replay the same ticket.

## Related

- [Add RAG to an existing Spring Boot app](/blog/spring-ai-rag-existing-spring-boot/)
- [Streaming LLM responses with SSE](/blog/streaming-llm-responses-spring-boot-sse/)
- [Tool calling in Java](/blog/spring-ai-tool-calling-java/)

## Reflections

I’d keep two pens handy for this test. First round, “Delivered June 1” earns a tick. Second round, the delivery lookup times out. If the very same words turn up again, I want my red pen.

## A question to consider

Run two requires a fresh conversation and no cache. The lookup times out but the assistant says “Delivered June 1.” Inspect the actual messages sent to the model and the tool and cache logs. What evidence could show that an old date slipped through? What can you conclude if you find none?
