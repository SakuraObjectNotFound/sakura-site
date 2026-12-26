---
title: "用 Java 给模型调用设并发上限"
description: "用 Java 17 限制同时发往模型的请求数，验证成功、拒绝和异常路径上的并发名额。"
pubDate: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "LLM", "Concurrency"]
featured: false
draft: false
---

模型服务有八个生成名额，第九位读者按下了发送。希望他立即收到“繁忙”，刚打好的字还在输入框里。终端实验先把八个名额缩成一个，检查第二个请求能被拒绝，第三个请求能进来。输入框里的字还在不在，等接回页面后另验。这样既能数出有多少请求没排上，也能避免读者已经离开、后台还在等名额。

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

屏幕上先是 `second rejected`，然后才是 `first finished`、`third admitted`。第二位怎么跑到第一位前面了？

第一个请求从信号量 `slots` 拿走唯一的名额，用 `entered` 报到，然后停在 `finish.await()`。这时第二个请求试着拿名额，`tryAcquire()` 当场返回 `false`，主线程印出拒绝消息，才放第一个请求离开。第一个请求退出时，`finally` 里的 `release()` 把名额还了回去，第三次就能进。

还可以把 `return "first finished";` 换成 `throw new Exception("failed");`，在 `first.get()` 处捕获 `java.util.concurrent.ExecutionException` 后继续。即使第一次抛错，第三次也该进得来。

## 接入真实的模型客户端

在 Spring 服务里为同一上游配额共享一个 `ModelGate` 实例。把同步的模型调用作为 lambda 交给 `gate.call(...)`。名额用尽时，在 Web 层把本地拒绝映射为 HTTP 503，并让页面提示稍后重试。给实际客户端设置连接和请求超时，否则挂起的调用会一直持有名额。若多个应用实例共享供应商配额，应为各实例分配名额，或在网关集中控制。

上例要求 lambda 返回时调用已经结束。如果 lambda 返回的是 `CompletableFuture` 或流对象，此时模型通常还在生成。异步实现需要在成功、失败或取消后的实际终止点释放一次名额；流式客户端还要验证断开浏览器连接后，上游何时停止工作。

## 在生产记录什么

先统计每分钟收到、准入、拒绝的请求数，再分别画出准入请求的首段输出延迟和全程耗时。供应商按每分钟 token 数限流时，八个长回答也可能触及配额；这时还应记录输入和输出 token 数。阅读室的[虚拟线程选读](/zh/reading/23-virtual-threads-and-model-queues/)给出了一种区分本地等待和上游等待的方法。

## 读后有感

终端规规矩矩地印出第二个请求被拒绝。我把这行英文翻成“请稍后再试”，读着还挺客气。要是连我刚敲的三百字也清空了，这话可就得翻成“劳驾，再写一遍”。

## 思考

给入口加个等候队列。批量摘要先到，聊天请求后到，只空出一个名额。怎么排这一次？如果聊天请求接连不断，给摘要留条什么规矩，才不至于让它一直等到明天？
