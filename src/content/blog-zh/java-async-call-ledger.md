---
title: "一次异步模型调用留下几条记录才算完整"
description: "把批次编号、流式结束信号和监控汇总对在一起，找回丢失的结果。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI News", "langchain4j", "spring-ai"]
draft: false
---

送出三条请求 A、B、C。B 最早完整返回，C 只送来半句就断开，A 在超时后才到。页面可能显示了三段字，用户却只拿到一份按时完成的结果。给每条请求独立记下提交、首段、末段和业务接收时间，单独计数迟到和中断。

把三个编号分开计数，按时完成率是 1/3。再看上游，B 和 A 都返回了完整结果，完成率是 2/3。若超时回调和迟到的成功回调各记一条终态，三条请求就会凭空多出一次结算。保留两条事件，只给 A 记一次面向用户的结论。

<span id="case-release-lab-async-java-chat-boundary"></span>

## Java 聊天接口返回 Future，测试怎样知道它何时结束

LangChain4j 1.20.0 引入实验性的异步 AI Service 返回类型，包括 CompletionStage。调用方法返回、聊天结果完成，是两个可以分别观察的时刻。 [langchain4j/langchain4j 1.20.0 · 2026-09-04](https://github.com/langchain4j/langchain4j/releases/tag/1.20.0)

### 分别计时方法返回和任务完成

想数一数回答有几个字符，偏偏回答还没来。程序先拿到一个 `CompletableFuture`，叫 `reply`。`thenApply` 给它留了一件事，等文字到了再算长度。返回的 `length` 也是个要等的结果。第一行打印时，只问长度算好了没有。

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

保存为 `CompletionProbe.java`，用 Java 17 运行 `java CompletionProbe.java`。先印出 `false`。接着程序自己送来 `tea`，`join()` 取到算好的长度 `3`。这几行只用 JDK，没向模型发请求。

接回聊天界面时，可以让测试模型交出一个尚未完成的 `reply`。等界面接手后，在测试线程调用 `complete`，看回答是否出现。另起一次，用 `completeExceptionally` 送入异常。界面应收到一次结束通知，能读到出错原因。

<span id="case-release-lab-batch-results-by-id"></span>

## 批量聊天结果需要一张请求编号对照表

LangChain4j 1.19.0 加入 AnthropicBatchChatModel。批量给三段文字分类时，必须能把一条失败结果也放回原来的位置。 [langchain4j/langchain4j 1.19.0 · 2026-08-14](https://github.com/langchain4j/langchain4j/releases/tag/1.19.0)

### 让第二项失败，打乱结果顺序

为三段样本指定稳定的本地编号，保存提交时的编号与文本映射。用测试响应按第三、第一、第二的顺序返回，第二条附上错误。按编号关联后检查三个位置：第一、第三条有标签，第二条保留错误。另送一份缺少第二条响应的样本，让它明确留在待核对清单，别在合并时消失。

<span id="case-release-lab-stream-finish-reason"></span>

## 流式回答的最后一个字段也值得写测试

Spring AI 1.0.5 修复了流式调用中 finishReason 的传递问题。用户已看到最后一个词时，应用仍可能需要知道回答是自然结束还是达到输出限制。 [spring-projects/spring-ai v1.0.5 · 2026-03-26](https://github.com/spring-projects/spring-ai/releases/tag/v1.0.5)

### 最后一段文字之后发生了什么

用本地测试服务回放两条流：把可见文本设成完全一样，只让末尾携带的结束原因不同。让应用按平时的流程拼接文本，并另行保存结束元数据。两条回答的文本断言应当相同，原因断言应能分开。再回放一次由测试服务中途断开的流，查看 UI 是否把它误标为正常结束。

<span id="case-release-lab-image-micrometer-observation"></span>

## 让图片请求在 Spring AI 指标中留下可检查的一笔

Spring AI 2.0.3 修复了图片请求的 Micrometer 指标缺失。服务能返回图片，只说明用户收到了响应，运维图表还得单独验。 [spring-projects/spring-ai v2.0.3 · 2026-11-20](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.3)

### 一次图片请求留下什么指标

给测试应用接上独立的 MeterRegistry，并在已有图片模型调用的前后各保存一份表项快照。将远端模型换成返回固定结果的本地测试服务，业务路径仍经过原来的模型客户端。比较变化的仪表名称、标签与计数，再重复一次相同请求。用实际产生的名称写断言，避免把一份旧图表的命名猜测写进代码。

<span id="case-release-lab-invocation-summary-metrics"></span>

## 把一次 AI 调用的汇总事件和明细事件对在一起

LangChain4j 1.23.0 加入 AiServiceInvocationSummaryEvent，可汇集一次 AI Service 调用的事件。监控同时消费明细与汇总时，同一次动作可能会记两遍。 [langchain4j/langchain4j 1.23.0 · 2026-10-28](https://github.com/langchain4j/langchain4j/releases/tag/1.23.0)

### 给汇总和明细找到同一个请求

构造两次有独立标识的调用：一次直接作答，另一次调用一个本地工具后作答。让测试监听器暂存逐条事件和调用汇总。按运行标识归组后，核对第一组工具执行数为零、第二组为一。分别用两种事件视图做计数，展示层再选定一个来源作为总数。

## 读后有感

A 到得晚，C 只说了半句。把两条都塞进“失败”那一栏，下一次排查就得从猜谜开始。我想保留 A 到达的时间和 C 最后交出的片段编号，用户那边仍然只算 B 按时交卷。

## 思考

你在第 2 秒关了页面，服务端第 4 秒生成完，约定的期限是 5 秒。凭这三条记录，能说你按时收到了完整回答吗？还缺哪条记录？
