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
authorNoteEn: "I’d love to hand back the permit at the first chunk and give the tenth caller a break. Then I put a finger on the 800 ms mark and trace another 1,200 ms of streaming. I’m so keen to help the person in the queue that I’ve counted someone still being served as gone."
authorNoteZh: "首段一到，就想把许可还回去，让第十位少等一会儿。这主意听着很体贴，直到我把手指按在时间表的第八百毫秒，往右一划，后头还拖着整整一千二百毫秒。等人的滋味我懂，怎么轮到算名额，就当人家已经走了？"
questionEn: "Caller nine closes the page after the first chunk. The gateway lets caller ten straight in. Seven other calls are still running. Which two timestamps for calls nine and ten could show that the upstream service briefly had nine calls on its hands?"
questionZh: "假设第九位刚收到首段就关了页面，网关立刻放第十位进去。其余七个调用都还在跑。想查上游有没有一度同时忙着九个调用，得把第九位和第十位的哪两个时刻放在一起看？"
sourceUrl: "https://docs.oracle.com/en/java/javase/24/migrate/significant-changes-jdk-24.html"
sourceDate: "Example revised 2026-12-18"
publicDomain: false
---

## What is the ninth request waiting for?

Nine people open a support chat. Behind the page a program forwards each question to the model and sends the reply back piece by piece. That program is the gateway.

Suppose the gateway gives each request its own virtual thread to follow the conversation. Nine threads can exist, but only eight calls to the model may run at once. A semaphore keeps count of the eight places. Taking a place is called acquiring a permit. The first eight replies are still streaming back. Caller nine has to wait, even with spare CPU time.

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
