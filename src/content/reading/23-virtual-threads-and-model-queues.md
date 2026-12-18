---
category: "technology"
weight: 23
titleEn: "Where Do Model Requests Queue After a Virtual-Thread Upgrade?"
titleZh: "虚拟线程上了线，模型请求在哪里排队？"
descriptionEn: "A request finishes in two seconds. How long did it occupy a slot? Follow a single virtual thread on JDK 24."
descriptionZh: "一条请求两秒才结束，调用名额实际占用了多久？在 JDK 24 的虚拟线程上拆开算。"
bylineEn: "objectnotfound · Java concurrency notes"
bylineZh: "objectnotfound · Java 并发笔记"
signalEn: "JDK 24 · JEP 491 · Streaming calls"
signalZh: "JDK 24 · JEP 491 · 流式调用"
sourceLabelEn: "Read the JDK 24 release changes"
sourceLabelZh: "查阅 JDK 24 变更说明"
readBasisEn: "The virtual thread behaviour follows Oracle’s JDK 24 documentation. We chose the timings and concurrency limit for this example."
readBasisZh: "虚拟线程行为依据 Oracle 的 JDK 24 文档。请求耗时和并发上限均为本站设置的假设条件。"
authorNoteEn: "I used to end sequence diagrams at “response successful”. Streaming makes that an awkward place to stop. Drawing a separate arrow for returning the permit tells me when the next caller actually has a chance."
authorNoteZh: "我以前画时序图时总爱把箭头停在“返回成功”。一旦响应可以分段送出，这个终点就变得含糊。把归还名额单独画出来，我才知道下一位用户究竟从哪一刻开始有机会。"
questionEn: "A reader closes the page as soon as the first words arrive. Which event would you log at the client and which at the gateway to find out when the permit becomes available again?"
questionZh: "用户在第一段输出出现后立刻关闭页面。要判断这个名额何时能再次使用，你会在客户端和网关各记录哪个事件？"
sourceUrl: "https://docs.oracle.com/en/java/javase/24/migrate/significant-changes-jdk-24.html"
sourceDate: "Example revised 2026-12-18"
publicDomain: false
---

## What is the ninth request waiting for?

Suppose a gateway starts a virtual thread for every request and uses a semaphore with eight permits to cap concurrent upstream calls. The ninth request arrives while all eight calls are still streaming. There is CPU capacity to spare. The ninth thread still needs a permit.

Here is an invented trace. The clock starts when the ninth request reaches the gateway.

| Elapsed time | Event at the gateway |
| --- | --- |
| 0 ms | Start waiting for a permit |
| 600 ms | Acquire a permit and call the upstream service |
| 800 ms | Read the first chunk of reply text |
| 2,000 ms | Finish reading the stream and release the permit |

Of the 800 ms before text reaches the gateway, 600 ms went on the local queue. The request held a permit for 1,400 ms, including 1,200 ms after the first words arrived. Releasing the permit at the first chunk could let a tenth call start while eight streams are still active.

## What changed in JDK 24?

The [JDK 24 release changes](https://docs.oracle.com/en/java/javase/24/migrate/significant-changes-jdk-24.html) describe JEP 491 in terms of a virtual thread and the platform thread carrying it. A virtual thread can now unmount during a supported blocking operation inside a `synchronized` block. It keeps the monitor. Another thread needing the same lock must still wait. [Oracle’s virtual thread guide](https://docs.oracle.com/en/java/javase/24/core/virtual-threads.html) covers unmounting and the cases where pinning can still occur.

In our trace the semaphore controls admission. Suppose every call holds a permit for exactly 1.4 seconds and all eight slots stay busy. Ignoring handover costs, the long-run average is about 5.7 completions per second. Dividing eight by two seconds would count the time spent waiting outside as time occupying a slot.

## Test a disconnect

Take the [Java example for limiting model concurrency](/blog/bound-model-concurrency-java/) and disconnect the client after the first chunk. Have the upstream stream take a while to end. Log cancellation, stream closure and permit release separately. A failed acquisition must release nothing. A successful one should return exactly one permit after cleanup. Check that all eight are available once the test drains.
