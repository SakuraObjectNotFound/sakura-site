---
title: "What happened to export four? Testing a bounded Java queue"
description: "Hold the first report in a one-worker Java 17 pool. Observe queue depth, rejection and completion, then add one waiting place."
pubDate: "2026-12-27"
ai: {"kind": "roles"}
tags: ["AI", "Java", "Backend"]
featured: false
draft: false
summaryZh: "用 JDK 17 跑一个只有一名工人的线程池，暂停第一份报表，观察排队数、拒绝和完成记录。"
---

Four clicks on Export. Four little messages saying “Accepted.” Later the download list holds three files. Click again and you might recover the fourth file. You might also get two copies tomorrow morning.

Here's a fictional incident for a Java backend portfolio. Give each export request a number and trace number four. You can have an AI assistant write a submission handler. Before telling it which file went missing, use this small program to test its assumptions.

## Pause the first report

Fast, empty jobs are awkward when you're trying to observe a backlog. Job one can finish before job two arrives, leaving you with no line to inspect. Have the first job signal that it has started and then wait. There's one worker and two chairs in the waiting area. Only after jobs two, three and four have all arrived do you release the first.

Save the program as `QueueDesk.java` and run `java QueueDesk.java` in a local directory with JDK 17 installed. A few printed lines stand in for file generation. Two `CountDownLatch` objects carry the signals. One tells the main thread that the first job is running. The other holds that job until it gets permission to continue. This saves you from guessing the speed of the machine or inserting a hopeful sleep.

```java
import java.util.concurrent.*;

public class QueueDesk {
    public static void main(String[] args) throws InterruptedException {
        var pool = new ThreadPoolExecutor(1, 1, 0L, TimeUnit.SECONDS,
                new ArrayBlockingQueue<>(2),
                new ThreadPoolExecutor.AbortPolicy());
        var started = new CountDownLatch(1);
        var release = new CountDownLatch(1);
        try {
            pool.execute(() -> {
                started.countDown();
                try {
                    release.await();
                    System.out.println("done 1");
                } catch (InterruptedException ex) {
                    Thread.currentThread().interrupt();
                }
            });
            started.await();
            for (int n = 2; n <= 4; n++) {
                int id = n;
                try {
                    pool.execute(() -> System.out.println("done " + id));
                    System.out.println("queued " + pool.getQueue().size());
                } catch (RejectedExecutionException ex) {
                    System.out.println("rejected " + id);
                }
            }
        } finally {
            release.countDown();
            pool.shutdown();
        }
        if (!pool.awaitTermination(5, TimeUnit.SECONDS)) {
            System.out.println("still running");
        }
    }
}
```

Read the first three lines. `queued 1` means one job is waiting, followed by `queued 2` and then `rejected 4`. The one and two are counts. The four is a request ID. Log a string of unlabeled numbers and the person on duty has to open the code to recover the units.

Only after release do you see `done 1`, `done 2` and `done 3`. Of four attempts, three ran to completion in this process and one was explicitly rejected. Imagine the handler catching the exception, logging “will process later” and replying “Accepted” to the page anyway. That would account for the discrepancy at the start. A real endpoint should return the failed submission status to its caller so the page can tell the user. Even a successful submission just means the executor took the job. File creation needs a separate completion record.

Read the constructor once more. The first two ones set the core and maximum worker counts. We made them equal here. The zero seconds sets the keep-alive time for idle workers, which by default applies only to workers beyond the core count. There isn't even a second worker here. Changing the number of seconds won't make the first report finish sooner. The last argument determines what happens when the pool is saturated. The policy here throws an exception. The main thread handles it and can still reach the release step.

## Two photographs taken at different times

Take a snapshot before releasing job one. One running, two waiting, zero complete, one rejected. Take another after all three completion lines have printed. The queue is empty. Suppose monitoring takes one snapshot a minute and catches only the second one. Where can you see the rejection?

Add a cumulative rejection counter to the demo and label the process start it counts from. For every accepted job, record submission and start times. Use a monotonic clock within the process to measure the wait. Take another reading at completion so you can separate a long wait from a slow job. Reading queue size works for a snapshot. When deciding whether a submission succeeded, use the submission outcome. Several callers could all have seen the last chair while it was still empty.

## Bring in another chair

Change just the two in `ArrayBlockingQueue<>(2)` to three. Keep the worker count fixed. In local runs of both versions on JDK 17, the third line in the second run changed to `queued 3` and `done 4` appeared at the end. Request four got a place. It still had to wait for the other three jobs to finish. This program models no report sizes and measures no files per second. Turn “one fewer rejection” into “throughput up by a third” and a reviewer need only ask how many seconds it took.

One more detail belongs in the portfolio. All the chairs here live in process memory. If the process exits before release, the waiting list goes with it. Promising that users can still find jobs after a restart calls for durable records, recovery and a way to avoid duplicates. For now this little program can answer a specific question. Did request four get a place or was it turned away on arrival?

## Sources

- [Oracle JDK 17 ThreadPoolExecutor queue and rejection policies](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html)
- [Oracle JDK 17 ArrayBlockingQueue](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ArrayBlockingQueue.html)
- [Oracle JDK 17 CountDownLatch](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/CountDownLatch.html)

## Reflections

I'm glad job one waits a little. Most of the time I'd want it to hurry up. Here the extra moment lets someone walk to the end of the line and count how many people are still waiting.

## A question to consider

Suppose a new rejection policy runs the job on the submitting thread. Job one is waiting and job four only prints a line. Which line could appear before `done 1`? If job four also waited on the same release signal, who could reach the line that opens the gate?
