---
category: "technology"
weight: 33
publicDomain: false
sourceUrl: "https://docs.oracle.com/en/java/javase/17/docs/api/jdk.jfr/jdk/jfr/Recording.html"
sourceDate: "2026-12-22"
titleZh: "线上慢了半秒，怎样把 JVM 事件对回那次请求"
descriptionZh: "一条 520 毫秒请求，等连接占了 300 毫秒。把 12 毫秒的 JVM 暂停画回原位，查清交班时还有多少时间没解释。"
bylineZh: "objectnotfound"
signalZh: "JEP 328 · JEP 349 · JEP 331 · JEP 377 · JEP 439 · JEP 484 · JEP 315"
sourceLabelZh: "对照文档 · JEP 328"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "一条请求花了 520 毫秒，连接等了 300，又逮着一次 12 毫秒的暂停。数字往报告里一填，我居然挺高兴，离交代清楚又近了一点。把两条线画在一起才发现，刚才那 12 毫秒已经交代过一回了。"
questionZh: "交班前又来一条长度相同的请求。等连接仍在第 80 到 380 毫秒，暂停却挪到了 375 到 387 毫秒。现在还有多少时间没标上？能据此断定请求被暂停拖慢了几毫秒吗？"
titleEn: "Matching JVM events to a half-second slowdown"
descriptionEn: "Place a 12 ms JVM pause inside a 300 ms connection wait on one 520 ms request. Find the unexplained intervals and plan the next measurement."
bylineEn: "objectnotfound"
signalEn: "JEP 328 · JEP 349 · JEP 331 · JEP 377 · JEP 439 · JEP 484 · JEP 315"
sourceLabelEn: "Reference · JEP 328"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "A 520 ms request, 300 ms waiting for a connection, and now a 12 ms pause. I’m oddly pleased to have accounted for another bit of the delay. Then I draw both intervals on one line. I’ve just given the same twelve milliseconds two jobs in my report."
questionEn: "A second 520 ms request waits from 80 to 380 ms, but its pause runs from 375 to 387 ms. How much time is still unmarked? Can you tell how much delay the pause actually caused?"
---
The handover gives the request a total time of 520 ms. Two more entries show 300 ms waiting for a connection and a 12 ms pause in the Java virtual machine (JVM), which runs the program. Someone has scribbled 520 − 300 − 12 = 208 in the margin. My job before I leave is to account for those 208 milliseconds.

I’d start by finding the twelve.

Here is a simulated trace. Every time is relative to the start of the same request on one time base.

| Event | Start (ms) | End (ms) | Duration (ms) |
| --- | --- | --- | --- |
| Request | 0 | 520 | 520 |
| Connection wait | 80 | 380 | 300 |
| JVM pause | 210 | 222 | 12 |

The pause sits entirely inside the wait. Colour each covered interval once. Only 80 through 380 gets ink. That leaves 80 ms on the left and 140 on the right, **220 ms** in all.

Start the next shift with the interval from 380 to 520. Find the first record after acquisition by request ID and compare the thread, stack and return time. This table alone cannot tell you how much the pause prolonged the wait or how many connections to add.

## Put JFR events on the request clock

<span id="case-038-jep-328"></span>

### JEP 328 · Flight Recorder

Java Flight Recorder (JFR) captures events over a recording interval. Check that the recording covers the request. Align event timestamps and durations with the application log on one time base and keep the original precision. For events lacking a request ID, record what the thread and stack tell you about the association.

Move the start of the pause to 530 ms. It may still appear in this recording, but the request has already ended. Filtering by time first can save a long detour through the wrong thread.

[Oracle · JDK 17 · Recording.dump](https://docs.oracle.com/en/java/javase/17/docs/api/jdk.jfr/jdk/jfr/Recording.html)

<span id="case-042-jep-349"></span>

### JEP 349 · JFR Event Streaming

Enable one event and count occurrences in a short observation window. Keep the callback small so that a sluggish consumer does not become the main source of delay.

Timestamp the event and its arrival at the consumer. If a burst of old events arrives together, the difference between those times reveals why an alert appeared late even when the underlying event timestamps are precise.

Record completion in the event and receipt in the callback. Their difference measures observation lag and belongs outside the method duration.

[Oracle · JDK 17 · RecordingStream.onEvent](https://docs.oracle.com/en/java/javase/17/docs/api/jdk.jfr/jdk/jfr/consumer/RecordingStream.html)

## Choose which allocation and GC leads to follow

<span id="case-040-jep-331"></span>

### JEP 331 · Low-Overhead Heap Profiling

Profile two runs that process the same input and compare major allocating call sites. The numbers describe a sample of allocation activity, distinct from objects retained at the end.

Suppose a formatter accounts for many samples during report generation. Once the job finishes, inspect retained instances separately. Short-lived strings can consume allocation bandwidth even if few survive.

Allocate a scratch array per request and retain a small counter for each. The arrays can dominate allocation while the counters explain steady growth.

[Oracle · JDK 17 · JVM TI · SampledObjectAlloc](https://docs.oracle.com/en/java/javase/17/docs/specs/jvmti.html#SampledObjectAlloc)

<span id="case-047-jep-377"></span>

### JEP 377 · ZGC: A Scalable Low-Latency Garbage Collector (Production)

ZGC aims to keep pauses short by doing much of the collection work concurrently. Benchmark a service with a fixed workload and observe tail latency, CPU utilisation and heap occupancy together as the collector runs.

Two configurations can have similar pause percentiles and very different throughput. Put requests per second and CPU headroom beside p99 response time, using the same warmup and the same offered load.

Suppose a request takes 240 ms from arrival to the last byte written. Just one 2 ms GC pause falls inside that interval. Mark when the connection pool handed out a connection on the same timeline. Where was the longest wait?

[Oracle · JDK 17 · ZGC](https://docs.oracle.com/en/java/javase/17/gctuning/z-garbage-collector1.html)

<span id="case-061-jep-439"></span>

### JEP 439 · Generational ZGC

Give a benchmark both a long-lived index and a stream of short-lived request objects. Compare collection activity and CPU cost at a fixed throughput, keeping heap size and runtime version in the report.

Keep the index populated across iterations and reset only the input stream between runs. Otherwise a benchmark that rebuilds everything repeatedly may measure a different age distribution from the live service.

Separate bytes allocated per second from bytes surviving a cycle. A burst of short requests may double the former with little change in the latter.

[Oracle · JDK 21 · Generational ZGC](https://docs.oracle.com/en/java/javase/21/gctuning/z-garbage-collector2.html)

## Check the build and machine if only deployment is slow

<span id="case-067-jep-484"></span>

### JEP 484 · Class-File API

Compile a tiny class with two overloads and enumerate its methods and descriptors directly from the class file. The method name alone cannot distinguish the two entries.

For methods named read, the descriptors ()I and (I)I describe different parameter lists. A report keyed by class, method name and descriptor keeps both rows distinct.

Check the output against two expected rows, `read()` with `()I` and `read(int)` with `(I)I`. If only one row survives aggregation, inspect the key.

[Oracle · JDK 24 · java.lang.classfile · ClassModel](https://docs.oracle.com/en/java/javase/24/docs/api/java.base/java/lang/classfile/package-summary.html)

<span id="case-033-jep-315"></span>

### JEP 315 · Improve Aarch64 Intrinsics

A workload dominated by parsing may benefit differently from one dominated by trigonometry. Keep both the processor model and the actual hot methods in a benchmark report.

For a numeric loop, feed the answer into a checksum and retain some changing input. A timing for a loop the compiler could eliminate says very little about the cost of the intrinsic.

Sum the sines of a batch of angles, then run a control loop that just adds the inputs. Even if the machines differ only on the first run, inspect the hot instructions to see which path each took.

[OpenJDK 11+28 · HotSpot · AArch64 · macroAssembler_aarch64_trig.cpp](https://github.com/openjdk/jdk/blob/jdk-11%2B28/src/hotspot/cpu/aarch64/macroAssembler_aarch64_trig.cpp)

If the delay appears only in the browser, separate the server response from paint. [Tracing a page refresh across three HTTP versions](/reading/field-http-delivery/)
