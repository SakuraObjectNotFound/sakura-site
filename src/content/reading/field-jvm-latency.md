---
category: "technology"
weight: 33
publicDomain: false
sourceUrl: "https://docs.oracle.com/en/java/javase/17/docs/api/jdk.jfr/jdk/jfr/Recording.html"
sourceDate: "2026-12-22"
titleZh: "线上慢了半秒，怎样把 JVM 事件对回那次请求"
descriptionZh: "把请求时间线、分配抽样、垃圾回收和部署产物放到同一份诊断记录里。"
bylineZh: "objectnotfound"
signalZh: "JEP 328 · JEP 349 · JEP 331 · JEP 377 · JEP 439 · JEP 484 · JEP 315"
sourceLabelZh: "对照文档 · JEP 328"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "一条请求花了 520 毫秒，连接等了 300，又逮着一次 12 毫秒的暂停。数字往报告里一填，我居然挺高兴，离交代清楚又近了一点。把两条线画在一起才发现，刚才那 12 毫秒已经交代过一回了。"
questionZh: "图上还有 220 毫秒空着，值班同事得交班了。现在能把“连接池太小”写进结论吗？哪一笔证据值得请下一班接着找？"
titleEn: "Matching JVM events to a half-second slowdown"
descriptionEn: "Align request timing with allocation samples, garbage collection and the deployed binary."
bylineEn: "objectnotfound"
signalEn: "JEP 328 · JEP 349 · JEP 331 · JEP 377 · JEP 439 · JEP 484 · JEP 315"
sourceLabelEn: "Reference · JEP 328"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "A 520 ms request, 300 ms waiting for a connection, and now a 12 ms pause. I’m oddly pleased to have accounted for another bit of the delay. Then I draw both intervals on one line. I’ve just given the same twelve milliseconds two jobs in my report."
questionEn: "There are still 220 ms unaccounted for and the shift is ending. Can you write “connection pool too small” in the handover? What would you ask the next person to look for?"
---

A 520 ms request spends 300 ms waiting for a connection. A 12 ms pause lies wholly inside that wait. Adding the intervals would subtract 12 ms twice. Draw the union, trace the remaining 220 ms to threads and code and check the target machine.

<span id="case-038-jep-328"></span>

## JEP 328 · Flight Recorder

Take a short recording over a known slow request and compare the request interval with allocation, lock and garbage-collection events. Event duration and stack information help distinguish a close coincidence from a useful lead.

For a request from 10.000 to 10.180 seconds, a 40 ms event beginning at 10.200 cannot account for time inside that interval. An event overlapping it is a candidate; inspect its thread and stack before drawing a conclusion.

A five-millisecond pause overlaps a 180-millisecond request. Even charging the full pause leaves 175 milliseconds to account for.

[Oracle · JDK 17 · Recording.dump](https://docs.oracle.com/en/java/javase/17/docs/api/jdk.jfr/jdk/jfr/Recording.html)

<span id="case-042-jep-349"></span>

## JEP 349 · JFR Event Streaming

Enable one event and count occurrences in a short observation window. Keep the callback small so that a sluggish consumer does not become the main source of delay.

Timestamp the event and its arrival at the consumer. If a burst of old events arrives together, the difference between those times reveals why an alert appeared late even when the underlying event timestamps are precise.

Record completion in the event and receipt in the callback. Their difference measures observation lag and belongs outside the method duration.

[Oracle · JDK 17 · RecordingStream.onEvent](https://docs.oracle.com/en/java/javase/17/docs/api/jdk.jfr/jdk/jfr/consumer/RecordingStream.html)

<span id="case-040-jep-331"></span>

## JEP 331 · Low-Overhead Heap Profiling

Profile two runs that process the same input and compare major allocating call sites. The numbers describe a sample of allocation activity, distinct from objects retained at the end.

Suppose a formatter accounts for many samples during report generation. Once the job finishes, inspect retained instances separately. Short-lived strings can consume allocation bandwidth even if few survive.

Allocate a scratch array per request and retain a small counter for each. The arrays can dominate allocation while the counters explain steady growth.

[Oracle · JDK 17 · JVM TI · SampledObjectAlloc](https://docs.oracle.com/en/java/javase/17/docs/specs/jvmti.html#SampledObjectAlloc)

<span id="case-047-jep-377"></span>

## JEP 377 · ZGC: A Scalable Low-Latency Garbage Collector (Production)

ZGC aims to keep pauses short by doing much of the collection work concurrently. Benchmark a service with a fixed workload and observe tail latency, CPU utilisation and heap occupancy together as the collector runs.

Two configurations can have similar pause percentiles and very different throughput. Put requests per second and CPU headroom beside p99 response time, using the same warmup and the same offered load.

Suppose a request takes 240 ms from arrival to the last byte written. Just one 2 ms GC pause falls inside that interval. Mark when the connection pool handed out a connection on the same timeline. Where was the longest wait?

[Oracle · JDK 17 · ZGC](https://docs.oracle.com/en/java/javase/17/gctuning/z-garbage-collector1.html)

<span id="case-061-jep-439"></span>

## JEP 439 · Generational ZGC

Give a benchmark both a long-lived index and a stream of short-lived request objects. Compare collection activity and CPU cost at a fixed throughput, keeping heap size and runtime version in the report.

Keep the index populated across iterations and reset only the input stream between runs. Otherwise a benchmark that rebuilds everything repeatedly may measure a different age distribution from the live service.

Separate bytes allocated per second from bytes surviving a cycle. A burst of short requests may double the former with little change in the latter.

[Oracle · JDK 21 · Generational ZGC](https://docs.oracle.com/en/java/javase/21/gctuning/z-garbage-collector2.html)

<span id="case-067-jep-484"></span>

## JEP 484 · Class-File API

Compile a tiny class with two overloads and enumerate its methods and descriptors directly from the class file. The method name alone cannot distinguish the two entries.

For methods named read, the descriptors ()I and (I)I describe different parameter lists. A report keyed by class, method name and descriptor keeps both rows distinct.

Check the output against two expected rows, `read()` with `()I` and `read(int)` with `(I)I`. If only one row survives aggregation, inspect the key.

[Oracle · JDK 24 · java.lang.classfile · ClassModel](https://docs.oracle.com/en/java/javase/24/docs/api/java.base/java/lang/classfile/package-summary.html)

<span id="case-033-jep-315"></span>

## JEP 315 · Improve Aarch64 Intrinsics

A workload dominated by parsing may benefit differently from one dominated by trigonometry. Keep both the processor model and the actual hot methods in a benchmark report.

For a numeric loop, feed the answer into a checksum and retain some changing input. A timing for a loop the compiler could eliminate says very little about the cost of the intrinsic.

Sum the sines of a batch of angles, then run a control loop that just adds the inputs. Even if the machines differ only on the first run, inspect the hot instructions to see which path each took.

[OpenJDK 11+28 · HotSpot · AArch64 · macroAssembler_aarch64_trig.cpp](https://github.com/openjdk/jdk/blob/jdk-11%2B28/src/hotspot/cpu/aarch64/macroAssembler_aarch64_trig.cpp)
