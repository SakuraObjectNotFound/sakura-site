---
title: "Accounting for an asynchronous model call"
description: "Reconcile batch IDs, stream endings and monitoring totals to locate missing results."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI News", "langchain4j", "spring-ai"]
draft: false
summaryZh: "把批次编号、流式结束信号和监控汇总对在一起，找回丢失的结果。"
---

Send A, B and C. B finishes first, C drops mid-sentence and A arrives after its deadline. Three fragments appear on screen, yet only one result was usable on time. Record submission, first chunk, last chunk and acceptance per ID and count late and interrupted responses separately.

Count distinct request IDs. The user gets one timely answer out of three. The upstream service completes two out of three, A and B. Counting both the timeout and the late success as terminal outcomes would inflate the total. Keep both events for A and record one outcome for the caller.

<span id="case-release-lab-async-java-chat-boundary"></span>

## Testing when an asynchronous Java chat call is complete

LangChain4j 1.20.0 introduced experimental asynchronous AI Service return types including CompletionStage. Returning from the Java method and completing the chat result are separately observable events. [langchain4j/langchain4j 1.20.0 · 2026-09-04](https://github.com/langchain4j/langchain4j/releases/tag/1.20.0)

### Time the return and the completion separately

How long is the reply? We haven’t received it yet. The program has a `CompletableFuture` called `reply`. With `thenApply` we ask it to count the characters when the text arrives. The returned `length` is itself a pending result. The first print statement asks whether that count is ready.

```java
import java.util.concurrent.CompletableFuture;

class CompletionProbe {
    public static void main(String[] args) {
        var reply = new CompletableFuture<String>();
        var length = reply.thenApply(String::length);
        System.out.println(length.isDone());
        reply.complete("tea");
        System.out.println(length.join());
    }
}
```

Save as `CompletionProbe.java` and run `java CompletionProbe.java` with Java 17. First you get `false`. The program supplies `tea` itself and `join()` retrieves the length, `3`. This example uses only the JDK and makes no model request.

To test the chat interface, have a fake model return a pending `reply`. Once the interface takes over, call `complete` from the test thread and check the displayed answer. In a fresh run, send an exception with `completeExceptionally`. Look for one notification that the operation ended, with the cause of the error.

<span id="case-release-lab-batch-results-by-id"></span>

## Pairing batch chat results with their requests

LangChain4j 1.19.0 introduced AnthropicBatchChatModel. In a batch of three classification jobs, even a failed result needs to find its way back to the right source text. [langchain4j/langchain4j 1.19.0 · 2026-08-14](https://github.com/langchain4j/langchain4j/releases/tag/1.19.0)

### Shuffle a batch with one failed item

Give three passages stable local identifiers and keep their mapping to the submitted texts. Feed a test response to the consumer in the order third, first, second, with an error on the second item. Join by identifier and check all three positions. The first and third should have labels, the second an error. Try a separate fixture with the second result missing. It should still be visible as an outstanding item.

<span id="case-release-lab-stream-finish-reason"></span>

## Checking the finish reason at the end of a Spring AI stream

Spring AI 1.0.5 fixed propagation of finishReason in streaming operations. Once the final word is on screen, an application may still need to know whether the answer finished normally or reached an output limit. [spring-projects/spring-ai v1.0.5 · 2026-03-26](https://github.com/spring-projects/spring-ai/releases/tag/v1.0.5)

### After the final text fragment

Replay two streams through a local test provider. Give them identical visible text and different terminal reasons. Let the application assemble the text normally and retain terminal metadata separately. Assert that the texts match and that their reasons differ. Then try a stream that the local service drops midway and inspect the status shown in the UI.

<span id="case-release-lab-image-micrometer-observation"></span>

## Checking that an image request reaches Spring AI metrics

Spring AI 2.0.3 fixed missing Micrometer metrics for images. Receiving an image proves the request reached the caller. The monitoring path has a separate result to verify. [spring-projects/spring-ai v2.0.3 · 2026-11-20](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.3)

### Trace one image request through the metrics

Attach an isolated MeterRegistry and snapshot it before and after an image request. Replace the remote provider with a local fixed response, keeping the application’s model client on the call path. Compare changed meter names, labels and counts, then repeat the same request. Base the assertion on the meter the installed version actually emits.

<span id="case-release-lab-invocation-summary-metrics"></span>

## Reconciling an invocation summary with individual AI events

LangChain4j 1.23.0 added AiServiceInvocationSummaryEvent to collect events for one AI Service invocation. A monitoring consumer that reads both streams has two opportunities to count the same action. [langchain4j/langchain4j 1.23.0 · 2026-10-28](https://github.com/langchain4j/langchain4j/releases/tag/1.23.0)

### Match a summary with its underlying events

Prepare two invocations with distinct identifiers. One answers directly and the other calls a local tool before answering. Have a test listener retain individual events and the invocation summary. Group by run and verify zero tool executions in the first group and one in the second. Compute counts independently from both views, then choose a single source for the displayed total.

## Reflection

A arrived late and C stopped halfway through a sentence. Put both under “failed” and the next investigation starts with a guessing game. I’d keep A’s arrival time and C’s final fragment number, while counting B as the only timely delivery.

## A question to consider

You close the page after 2 seconds. The server finishes at 4 seconds, with a deadline of 5 seconds. Do those times prove you received the full answer on time? What would you need to check?
