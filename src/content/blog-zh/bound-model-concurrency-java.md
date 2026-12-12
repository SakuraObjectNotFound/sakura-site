---
title: "用 Java 给模型调用设并发上限"
description: "用一个可运行的 Java 17 示例观察调用名额的占用、拒绝和释放，再把同一个限制接到模型客户端。"
pubDate: 2026-12-12
updatedDate: "2026-12-12"
tags: ["Java", "LLM", "Concurrency"]
featured: false
draft: false
---

模型服务有八个生成名额，第九位读者按下了发送。这个例子让他立即收到“繁忙”，并把刚打好的字留在输入框里。这样既能数出有多少请求没排上，也能避免读者已经离开、后台还在等名额。

## 先用一个名额制造拥挤

把下面的代码存为 `ModelGate.java`，用 JDK 17 或更高版本运行 `java ModelGate.java`。这里用两个门闩模拟一次尚未结束的模型调用，方便在它占住名额时准确送入第二个请求。整个实验可以离线运行。

```java
import java.util.concurrent.Callable;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.Semaphore;

public class ModelGate {
    private final Semaphore slots;

    public ModelGate(int limit) {
        if (limit < 1) throw new IllegalArgumentException("limit must be positive");
        slots = new Semaphore(limit);
    }

    public <T> T call(Callable<T> model) throws Exception {
        if (!slots.tryAcquire()) throw new RejectedExecutionException("busy");
        try {
            return model.call();
        } finally {
            slots.release();
        }
    }

    public static void main(String[] args) throws Exception {
        var gate = new ModelGate(1);
        var entered = new CountDownLatch(1);
        var finish = new CountDownLatch(1);
        var worker = Executors.newSingleThreadExecutor();
        try {
            var first = worker.submit(() -> gate.call(() -> {
                entered.countDown();
                finish.await();
                return "first finished";
            }));
            entered.await();
            try {
                gate.call(() -> "unexpected second call");
                throw new AssertionError("second call was admitted");
            } catch (RejectedExecutionException expected) {
                System.out.println("second rejected");
            } finally {
                finish.countDown();
            }
            System.out.println(first.get());
            System.out.println(gate.call(() -> "third admitted"));
        } finally {
            finish.countDown();
            worker.shutdownNow();
        }
    }
}
```

应当依次看到 `second rejected`、`first finished`、`third admitted`。第一个门闩保证主线程知道调用已进入，第二个门闩决定调用何时结束，所以不需要猜测该休眠多少毫秒。想检查异常路径，可以把第一处 `return "first finished";` 换成抛出异常，并在 `first.get()` 处捕获 `ExecutionException`。第三次调用仍应成功，原因在 `finally`。

## 接入真实的模型客户端

在 Spring 服务里为同一上游配额共享一个 `ModelGate` 实例。把同步的模型调用作为 lambda 交给 `gate.call(...)`。名额用尽时，在 Web 层把本地拒绝映射为 HTTP 503，并让页面提示稍后重试。给实际客户端设置连接和请求超时，否则挂起的调用会一直持有名额。若多个应用实例共享供应商配额，应为各实例分配名额，或在网关集中控制。

上例要求 lambda 返回时调用已经结束。如果 lambda 返回的是 `CompletableFuture` 或流对象，此时模型通常还在生成。异步实现需要在成功、失败或取消后的实际终止点释放一次名额；流式客户端还要验证断开浏览器连接后，上游何时停止工作。

## 在生产记录什么

先统计每分钟收到、准入、拒绝的请求数，再分别画出准入请求的首段输出延迟和全程耗时。供应商按每分钟 token 数限流时，八个长回答也可能触及配额；这时还应记录输入和输出 token 数。阅读室的[虚拟线程选读](/zh/reading/23-virtual-threads-and-model-queues/)给出了一种区分本地等待和上游等待的方法。

## 读后有感

我喜欢这个实验里第三次调用的作用。前两次只能说明门关得上，第三次才说明门能重新打开。接入模型 SDK 时，我会把“失败后下一位用户能否继续”写进验收用例。

## 思考

如果八个短请求只占用两秒，而八个长请求会占用一分钟，你会用哪条用户体验指标判断是否应该给它们分开配额？
