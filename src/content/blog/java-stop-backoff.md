---
title: "Does a Java search assistant retry after the user presses Stop?"
description: "Use a latch to time a cancellation and check both the Future result and the worker’s exit."
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["Engineering","Java","Concurrency","Cancellation"]
featured: false
draft: false
summaryZh: "用一个门闩固定取消时机，分开验证 Future 的返回值和后台任务真正退出的时刻。"
---

A search request fails and the tool plans to try again in ten seconds. The reader closes the page. A log entry says cancellation succeeded. How much does that tell us about the next attempt?

[A Gemini CLI change](https://github.com/google-gemini/gemini-cli/releases/tag/v0.74.0) addresses a search deadline and retries after an abort. Our Java exercise makes no network calls. A counter stands in for a request so we can observe the gap between the first failure and the next attempt.

## Let the worker signal first

How does the search worker find out the page closed? The application has to pass the stop request on to the running task. Our experiment begins at that handoff. The main thread waits for the first attempt to be counted, then calls `job.cancel(true)` to simulate pressing Stop. Will the worker increment `attempts` again?

Save as `StopRetry.java` and run `java StopRetry.java` with JDK 17.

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

The `CountDownLatch` guarantees that the first attempt has been counted when the caller hears from the worker. The signal may arrive just before `sleep`. If the interrupt gets there first, entering sleep with the flag set still takes the exception path.

My run printed `true` and `1`. The first line records the result of [Future.cancel](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/Future.html). The second reads the count after this dedicated pool terminates. The three-second wait exposes a stuck worker promptly.

## Let one interrupt slip through

Replace the two lines in the `catch` block with `continue;` and run again. When sleep throws [InterruptedException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Thread.html), it clears the interrupt status. The next iteration can increment the count and sleep again. The first line will typically still say true while cleanup reports `worker still running`.

The initial `shutdown()` gives the task a chance to exit on its own. Starting with `shutdownNow()` could deliver a second interrupt and hide the lost signal. For real requests, add a transport deadline and use the client’s cancellation mechanism for in-flight work.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `StopRetry.java`

## Reflection

“Retry in ten seconds.” There’s a time and a place for keeping a promise. I’d hate to press Stop, wait ten seconds and find the little counter at the back still shouting “One more go!”

## A question to consider

Both tests print `true` and finish within three seconds. One uses `shutdown()`. The other goes straight to `shutdownNow()`. You’re checking whether the worker missed the first interrupt. Whose result do you trust here, and who might have given the other worker a second nudge?
