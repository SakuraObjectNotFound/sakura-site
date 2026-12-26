---
title: "How big should a Java thread pool queue be? Start with six jobs"
description: "Trace the sixth task through two workers and three queue slots, then size the queue from the waiting-time budget."
pubDate: "2026-12-15"
tags: ["Deep dives","Java","Concurrency","Latency"]
summaryZh: "给线程池两个工作线程和三个排队位置，跟踪第六个任务的去向，再从等待时限反推队列容量。"
featured: false
draft: false
updatedDate: "2026-12-18"
---

Suppose a summary endpoint takes two seconds per job and the caller can wait three. Does a queue of a thousand make sense? A task may still be waiting politely long after its reader has closed the tab.

I wanted a quieter scene than production. Java 17, two workers, three waiting places and a closed gate. When the sixth task arrives, the machine’s speed has very little say in the matter. Freeze that moment before debating capacity and timeouts.

## Keep sleep out of the experiment

Save the code as `QueueLab.java` and run `java QueueLab.java` with JDK 17. The latches have different jobs. `began` waits until both workers start. `gate` keeps them occupied until inspection ends. The five-second startup timeout simply lets a broken setup fail promptly.

```java
import java.util.concurrent.*;

public class QueueLab {
    public static void main(String[] args) throws Exception {
        var gate = new CountDownLatch(1);
        var began = new CountDownLatch(2);
        var pool = new ThreadPoolExecutor(2, 2, 0, TimeUnit.SECONDS,
            new ArrayBlockingQueue<Runnable>(3),
            new ThreadPoolExecutor.AbortPolicy());
        Runnable work = () -> {
            began.countDown();
            try {
                gate.await();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        };
        try {
            pool.execute(work);
            pool.execute(work);
            if (!began.await(5, TimeUnit.SECONDS)) throw new AssertionError();
            for (int i = 0; i < 3; i++) pool.execute(work);
            System.out.println("queued=" + pool.getQueue().size());
            try {
                pool.execute(work);
                throw new AssertionError("sixth task accepted");
            } catch (RejectedExecutionException expected) {
                System.out.println("rejected=6");
            }
        } finally {
            gate.countDown();
            pool.shutdown();
            if (!pool.awaitTermination(5, TimeUnit.SECONDS)) pool.shutdownNow();
        }
    }
}
```

I got these lines on OpenJDK 17.

```text
queued=3
rejected=6
```

Six is the task number. There was one rejection. Both assertions are worth keeping. A failed startup or an unexpectedly accepted sixth job should fail the test. Leaving `gate.countDown()` at the end of the happy path could strand the worker threads after an assertion. Putting cleanup in `finally` makes repeated runs much more pleasant.

## Change the maximum to four and predict again

Below the core pool size, the executor prefers starting a worker. Once at core size, it ordinarily tries to queue the task. When the queue cannot accept it, the executor attempts to grow up to the maximum. If neither route works, or the executor has shut down, its rejection policy takes over.

Change only the second 2 in the constructor to 4. The sixth task can now go directly to a third worker and the original assertion should fail. Task three may still be sitting in the queue while task six starts. A first-in, first-out queue does not impose a global start order across the whole executor.

With a queue that almost never fills, raising the maximum may appear to do nothing. As long as work keeps entering the queue, the pool has little reason to grow. A dashboard might show abundant spare thread capacity while the most useful number is the age of the oldest waiting job.

## Work backwards from three seconds

Return to the summary service. Assume both workers have just started, each job takes exactly two seconds, and network and scheduling cost nothing. Three more jobs arrive together.

| Job | Starts | Finishes |
|---|---:|---:|
| Two running jobs | 0 s | 2 s |
| Waiting jobs one and two | 2 s | 4 s |
| Waiting job three | 4 s | 6 s |

Even a single waiting place would admit a job that misses the three-second deadline at that instant. If the running jobs were nearly done, the conclusion could change. Capacity bounds memory and bursts. A deadline needs additional information.

I would carry a deadline to the point of execution and record submission, start, finish and caller abandonment separately. Recompute remaining time when a job starts and stop early if it is already out of time. Downstream work needs its own timeouts and cancellation contract. A disconnected browser does not magically cancel a computation.

## Who ends up doing rejected work?

The example uses `AbortPolicy` to make rejection visible to the submitter. A synchronous endpoint can turn overload into a quick explicit failure and suggest trying later. Work that can wait might instead go into durable storage with an ID the caller can query. Those interfaces make very different promises about acceptance.

While the executor is running, `CallerRunsPolicy` can execute the work on the submitting thread. A batch loop that can afford to slow down gets natural feedback. If the submitter runs a network event loop, a single two-second summary can stall many unrelated connections. The policy also discards work after shutdown. It makes a poor delivery receipt.

I would graph rejection count, queue-wait percentiles and completed work separately. A chart of mean latency for successful requests alone can look particularly healthy when the system rejects every slow one.

## Sources and further reading

[Java 17 pool policies](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html) · [CountDownLatch](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/CountDownLatch.html)

[Passing deadlines between steps](/blog/java-retry-capacity/#case-java-workflow-step-deadline) · [Defining end-to-end p95](/blog/java-rag-tail-latency/)

## Reflections

An extra chair would give the sixth job somewhere to sit. Three others are still waiting for their turn, though. I’d also take a look at the two workers already on the job. How much longer will they be busy?

## A question to consider

Use two fixed workers and a first-in, first-out queue. Both workers have just started, three jobs are waiting and job six takes the new seat. The queue closes behind it. Every job takes two seconds. Ignoring scheduling overhead, when can job six start? Should it be admitted with a two-second waiting budget?
