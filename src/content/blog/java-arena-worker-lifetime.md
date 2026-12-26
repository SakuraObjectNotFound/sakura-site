---
title: "Who closes the Arena when a Java worker reads a vector?"
description: "A single integer is enough to test thread ownership, an expired memory segment and the order in which a reader and an arena should finish."
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["Engineering","Java","FFM","Concurrency"]
featured: false
draft: false
summaryZh: "把问题缩到一个整数，用三次读取区分线程归属、内存段失效和正确的任务收尾。"
---

A vector search service puts a batch of features in off-heap memory. The main thread passes a memory segment to each worker. An integer the main thread could read now triggers an exception in the pool.

An [Inside Java talk](https://inside.java/2026/12/21/beyond-java-vector-api/) explores how vector computation can work with the Foreign Function & Memory API (FFM). After the [vector tail exercise](/blog/java-vector-tail-dot-product/), it helps to shrink the vector to one integer. With the arithmetic out of the way, two questions remain. Which thread may read it? How long does access last?

## Make the order of all three reads explicit

An `Arena` manages a group of memory allocations. Here `allocateFrom` stores the integer 42 and returns a `MemorySegment` through which a worker can read it. Find the closing brace of each of the three `try` blocks that open an arena. At that brace Java closes the arena. The worker’s segment still refers to the same memory. The worker has no private copy of 42.

Save the program as `ArenaTasks.java`. It uses the final FFM API from JDK 22. In an empty directory compile with `javac --release 22 ArenaTasks.java` and run `java ArenaTasks`. I ran both commands on JDK 25.

```java
import java.lang.foreign.Arena;
import java.lang.foreign.MemorySegment;
import java.util.concurrent.*;
import static java.lang.foreign.ValueLayout.JAVA_INT;

public class ArenaTasks {
    static Future<Integer> read(ExecutorService pool, MemorySegment slice) {
        return pool.submit(() -> slice.get(JAVA_INT, 0));
    }

    static void expect(Future<Integer> f, Class<?> type) throws Exception {
        try {
            f.get(3, TimeUnit.SECONDS);
            throw new AssertionError("read succeeded");
        } catch (ExecutionException e) {
            if (!type.isInstance(e.getCause())) throw e;
            System.out.println(type.getSimpleName());
        }
    }

    public static void main(String[] args) throws Exception {
        try (var pool = Executors.newSingleThreadExecutor()) {
            try (var local = Arena.ofConfined()) {
                var s = local.allocateFrom(JAVA_INT, 42);
                expect(read(pool, s), WrongThreadException.class);
            }
            MemorySegment stale;
            try (var shared = Arena.ofShared()) {
                stale = shared.allocateFrom(JAVA_INT, 42);
            }
            expect(read(pool, stale), IllegalStateException.class);

            try (var shared = Arena.ofShared()) {
                var s = shared.allocateFrom(JAVA_INT, 42);
                int score = read(pool, s).get(3, TimeUnit.SECONDS);
                if (score != 42) throw new AssertionError(score);
                System.out.println(score);
            }
        }
    }
}
```

[Download the three examples](/downloads/java-ai-workshops-20261221.zip) · `ArenaTasks.java`

The lines appear in order as `WrongThreadException`, `IllegalStateException` and `42`. The first two trials exercise separate checks. The third tests a successful handover.

| Allocation | State when the worker reads | Outcome |
| --- | --- | --- |
| Confined arena created by the main thread | Open, with a different thread reading | Thread check fails |
| Shared arena | Closed before submission | Lifetime check fails |
| Shared arena | Closed after the result arrives | Read succeeds |

## Why the second submission sits outside the braces

Suppose we submit the second read inside the `try` but wait for its result outside. The worker’s read now races the close. If the worker gets 42 first, `expect` raises an assertion saying `read succeeded` because this test expects a failure. Moving the submission outside too puts the close before the read on every run.

The variable `stale` still refers to a [MemorySegment](https://docs.oracle.com/en/java/javase/22/docs/api/java.base/java/lang/foreign/MemorySegment.html). The [Arena contract](https://docs.oracle.com/en/java/javase/22/docs/api/java.base/java/lang/foreign/Arena.html) sets the lifetime of the underlying storage. Keeping the Java reference preserves the handle alone.

The place where the exception arrives matters too. The worker fails while reading. The submitting thread sees an `ExecutionException` when it calls `get`. Checking its cause makes the test fail if a different error slips in.

## Give the batch eight readers

Suppose a batch owns a shared arena and each task reads part of a vector. On the normal path, collect all eight results before releasing the memory. If task three fails first, record the exception, wait for the remaining readers to finish and then report the failure.

The three-second limit keeps the exercise bounded. A timeout in production tells you when the caller stopped waiting. Even a cancellation request needs a separate check that the reader has finished. A batch with its own executor can stop submissions and wait for termination before releasing the arena. A long-lived pool needs a completion signal for the readers in this particular batch.

## Reflection

A request can time out while the last reader still has the handout. I’d draw every reader next to the memory it uses and mark the batch responsible for cleanup. The line I’d trace twice is the one where a task fails early.

## A question to consider

The caller must report a timeout at 100 milliseconds. The last reader needs another 20. Who should keep the arena alive, and what signal should trigger its close?
