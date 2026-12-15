---
title: "Testing when an asynchronous Java chat call is complete"
description: "The Future arrived. Hold the victory party until the answer does. LangChain4j 1.20.0 introduced experimental asynchronous AI Service return types including CompletionStage. Returning from the Java method and completing the chat result are separately observable events."
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "拿到 Future 就宣布完工，庆功宴开早了。LangChain4j 1.20.0 引入实验性的异步 AI Service 返回类型，包括 CompletionStage。调用方法返回、聊天结果完成，是两个可以分别观察的时刻。"
---

LangChain4j 1.20.0 introduced experimental asynchronous AI Service return types including CompletionStage. Returning from the Java method and completing the chat result are separately observable events. [langchain4j/langchain4j 1.20.0 · 2026-09-04](https://github.com/langchain4j/langchain4j/releases/tag/1.20.0)

## Try it in your project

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
