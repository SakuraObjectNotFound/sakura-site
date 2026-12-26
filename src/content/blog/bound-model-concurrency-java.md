---
title: "Limit Concurrent Model Calls in Java"
description: "Limit in-flight model calls in Java 17 and check permit handling on success, rejection and failure."
pubDate: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "LLM", "Concurrency"]
featured: false
draft: false
summaryZh: "用 Java 17 限制同时发往模型的请求数，验证成功、拒绝和异常路径上的并发名额。"
---

Eight replies are already being generated when a ninth reader presses Send. The goal is an immediate busy response with the draft still in the input box. First try a single slot in the terminal and check that the second request is rejected and the third gets in. Keeping the draft is a separate check once the page is wired up. That gives us a count of rejected requests and avoids queueing work for readers who have already left.

## Make one slot busy

Save the following as `ModelGate.java` and run `java ModelGate.java` with JDK 17 or later. Two latches hold a simulated model call open so that the second request arrives while the slot is occupied. You can run the experiment offline.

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

The first line says `second rejected`, followed by `first finished` and `third admitted`. How did the second request get ahead of the first?

The first request takes the sole permit from the semaphore `slots`, signals `entered` and pauses at `finish.await()`. When the second request tries to take a permit, `tryAcquire()` returns `false` immediately. The main thread prints the rejection before letting the first call finish. That call returns the permit with `release()` in `finally`, making room for the third.

Try replacing `return "first finished";` with `throw new Exception("failed");`. Catch `java.util.concurrent.ExecutionException` around `first.get()` and continue. The third call should still get in.

## Connect a model client

In a Spring service, share one gate among calls drawing on the same upstream allowance. Pass the synchronous model operation to `gate.call(...)` as a lambda. Map a local rejection to HTTP 503 at the web boundary and let the UI offer another attempt later. Configure connection and request timeouts on the client. A call that hangs can hold its permit indefinitely. If several application instances share one provider quota, divide the permits among them or enforce a shared limit at the gateway.

This example assumes the operation is complete when the lambda returns. A lambda returning a future or stream usually returns while generation is still underway. An asynchronous gate needs to release exactly once at the terminal point after success, failure or cancellation. For a streaming client, check when upstream work actually stops after a browser disconnects.

## What to measure

Count arrivals, admissions and rejections per minute. For admitted calls, plot time to first output and total duration separately. Eight long answers can still exhaust a provider's tokens-per-minute allowance, so record input and output token counts where that quota applies. The [virtual-thread reading](/reading/23-virtual-threads-and-model-queues/) works through an example of separating local waits from upstream delays.

## Reflection

The terminal says the second request was rejected. “Please try again later” sounds polite enough. If the page also wipes out the 300 characters I just typed, it might as well say “Please write that all over again.”

## A question to consider

Add a waiting queue. A batch summary arrived before a chat request and one slot opens up. Who gets this turn? If chats keep coming, what rule keeps the summary from waiting until tomorrow?
