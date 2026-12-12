---
title: "Limit Concurrent Model Calls in Java"
description: "Build a per-instance admission limit for a model client and test saturation and recovery with a deterministic Java 17 example."
pubDate: 2026-12-12
updatedDate: "2026-12-12"
tags: ["Java", "LLM", "Concurrency"]
featured: false
draft: false
summaryZh: "用一个可运行的 Java 17 示例观察调用名额的占用、拒绝和释放，再把同一个限制接到模型客户端。"
---

Eight replies are already being generated when a ninth reader presses Send. In this example the application returns a busy response immediately and leaves the draft in the input box. That gives us a count of rejected requests and avoids queueing work for readers who have already left.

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

The three lines should read `second rejected`, `first finished` and `third admitted`, in that order. The first latch tells the main thread that the call has started. The second determines when it can finish. There is no sleep interval to tune. To test failure, replace the first call's return statement with an exception and catch `ExecutionException` around `first.get()`. The third call should still succeed because of the release in `finally`.

## Connect a model client

In a Spring service, share one gate among calls drawing on the same upstream allowance. Pass the synchronous model operation to `gate.call(...)` as a lambda. Map a local rejection to HTTP 503 at the web boundary and let the UI offer another attempt later. Configure connection and request timeouts on the client. A call that hangs can hold its permit indefinitely. If several application instances share one provider quota, divide the permits among them or enforce a shared limit at the gateway.

This example assumes the operation is complete when the lambda returns. A lambda returning a future or stream usually returns while generation is still underway. An asynchronous gate needs to release exactly once at the terminal point after success, failure or cancellation. For a streaming client, check when upstream work actually stops after a browser disconnects.

## What to measure

Count arrivals, admissions and rejections per minute. For admitted calls, plot time to first output and total duration separately. Eight long answers can still exhaust a provider's tokens-per-minute allowance, so record input and output token counts where that quota applies. The [virtual-thread reading](/reading/23-virtual-threads-and-model-queues/) works through an example of separating local waits from upstream delays.

## Reflection

The third call earns its place in this test. The first two prove the gate can close. Only the third proves it can open again. When integrating a model SDK, I'd include a test that asks whether the next user can get through after a failed generation.

## A question to consider

Eight short requests might occupy their slots for two seconds, eight long ones for a minute. Which user-facing metric would help you decide whether they should share a limit?
