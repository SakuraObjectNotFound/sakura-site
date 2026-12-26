---
title: "用户点了停止，Java 搜索助手还会重试吗？"
description: "用一个门闩固定取消时机，分开验证 Future 的返回值和后台任务真正退出的时刻。"
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["技术长文","Java","Concurrency","Cancellation"]
featured: false
draft: false
---

搜索工具第一次请求失败，约好十秒后再试。读者关掉页面，后台线程却可能还在等第二次机会。日志里看到「取消成功」就够了吗？

[Gemini CLI 的一项修订](https://github.com/google-gemini/gemini-cli/releases/tag/v0.74.0)涉及搜索时间上限和中止后的重试。下面写一个零网络请求的 Java 实验。把每次调用简化成计数器加一，专门观察第一次失败和第二次尝试之间的空档。

## 让工作线程先报到

保存为 `StopRetry.java`，用 JDK 17 运行 `java StopRetry.java`。

```java
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

public class StopRetry {
    public static void main(String[] args) throws Exception {
        var attempts = new AtomicInteger();
        var backingOff = new CountDownLatch(1);
        var pool = Executors.newSingleThreadExecutor();
        try {
            var job = pool.submit(() -> {
                for (int i = 0; i < 3; i++) {
                    if (Thread.currentThread().isInterrupted()) return;
                    attempts.incrementAndGet();
                    if (i == 2) return;
                    backingOff.countDown();
                    try { Thread.sleep(10_000); }
                    catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                        return;
                    }
                }
            });
            if (!backingOff.await(3, TimeUnit.SECONDS)) throw new AssertionError();
            System.out.println(job.cancel(true));
        } finally {
            pool.shutdown();
            if (!pool.awaitTermination(3, TimeUnit.SECONDS)) {
                pool.shutdownNow();
                throw new AssertionError("worker still running");
            }
        }
        System.out.println(attempts.get());
    }
}
```

`CountDownLatch` 保证主线程收到信号时，第一次尝试已经计数。信号可能早于 `sleep` 一点点。如果中断先到了，线程带着中断标记进入睡眠，同样会走异常分支。

本地输出是 `true` 和 `1`。第一行记录 [Future.cancel](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/Future.html) 的结果。第二行在独立线程池终止后才读取，说明这次实验只走了一次尝试。三秒的等待上限让卡住的试验尽早暴露。

## 故意让一次中断溜过去

把 `catch` 中的两行换成 `continue;` 再运行。睡眠抛出 [InterruptedException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Thread.html) 时会清除中断标记。下一轮可能又把计数加一，接着进入第二次睡眠。此时通常能看到首行仍是 true，收尾却报告 `worker still running`。

这里特意先调用 `shutdown()`，给任务机会自己退出。若一上来就用 `shutdownNow()`，测试框架会额外发一次中断，容易掩盖业务代码吞掉第一次中断的问题。线上的网络请求还应带有传输层的截止时间，并按客户端约定取消在途操作。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `StopRetry.java`

## 读后有感

十秒后的那次重试，最好别成了读者关掉页面以后还在履行的约定。我想把收到停止信号和最后一次真正发出请求的时间摆在一起。两者的先后，比变灰的按钮更能解释这笔调用。

## 思考

如果你点停止时，程序刚查完“还能不能重试”，请求却还没发出去，你希望发出前再查一次吗？已经在路上的那次又该怎么记？
