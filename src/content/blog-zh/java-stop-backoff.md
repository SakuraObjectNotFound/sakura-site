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

关掉页面，后台怎么知道？这得由应用把停止信号交给正在执行搜索的任务。实验从这一步开始。主线程等到第一次尝试已经记账，才用 `job.cancel(true)` 模拟按下停止。工作线程还会不会再把 `attempts` 加一？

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

“十秒后重试。”这句承诺真得挑时候兑现。最叫我犯嘀咕的是，明明按过停止，等了十秒，后台那个小计数器还在替我喊“再来一次”。

## 思考

两份测试都打印了 `true`，都在三秒内收了工。一份用 `shutdown()`，另一份上来就用 `shutdownNow()`。想查工作线程有没有漏掉第一次中断，拿哪份作证比较踏实？另一份是谁又帮了一把？
