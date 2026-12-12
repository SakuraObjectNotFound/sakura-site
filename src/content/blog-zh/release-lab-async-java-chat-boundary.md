---
title: "Java 聊天接口返回 Future，测试怎样知道它何时结束"
description: "LangChain4j 1.20.0 引入实验性的异步 AI Service 返回类型，包括 CompletionStage。调用方法返回、聊天结果完成，是两个可以分别观察的时刻。"
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

资料归档于 2026-09-05，本站首次发布于 2026-12-12。

LangChain4j 1.20.0 引入实验性的异步 AI Service 返回类型，包括 CompletionStage。调用方法返回、聊天结果完成，是两个可以分别观察的时刻。 [langchain4j/langchain4j 1.20.0 · 2026-09-04](https://github.com/langchain4j/langchain4j/releases/tag/1.20.0)

## 在项目里验证

让假的模型返回一个还没完成的 CompletableFuture，先调用服务，把得到的阶段交给界面逻辑。在测试线程手动完成这个 future 后，再检查结果展示。第二次改用 completeExceptionally，检查唯一一次结束通知能否带出错误。下方是可独立运行的 JDK 探针，先把这两个时刻分开，再接入框架。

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

用 Java 17 运行 `java CompletionProbe.java`。两行输出依次为 `false` 和 `3`。

## 读后有感

固定等待五十毫秒让测试结果取决于机器快慢。自己控制完成信号，才能在断言时确定请求究竟还在不在路上。

## 思考

界面应该在请求发出、方法返回还是结果完成时恢复发送按钮？
