---
title: "Testing when an asynchronous Java chat call is complete"
description: "Hold a test future open and distinguish method return, result delivery and failure notification."
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "让测试模型暂时不完成 Future，分别记录调用返回、结果到达和失败通知。"
---

LangChain4j 1.20.0 introduced experimental asynchronous AI Service return types including CompletionStage. Returning from the Java method and completing the chat result are separately observable events. [langchain4j/langchain4j 1.20.0 · 2026-09-04](https://github.com/langchain4j/langchain4j/releases/tag/1.20.0)

## Time the return and the completion separately

Have a fake model return an incomplete CompletableFuture. Call the service and pass its returned stage to the UI logic. Complete the fake from the test thread, then check what appears. In a second run use completeExceptionally and inspect the single terminal notification. The standalone JDK probe below isolates the two moments before you wire in the framework.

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

Run `java CompletionProbe.java` with Java 17. The two output lines are `false` and `3`.

## Reflections

A fixed fifty-millisecond sleep leaves the outcome to the machine. A completion signal controlled by the test gives each assertion a known point in the request.

## A question to consider

Which event should re-enable the send button in your interface?
