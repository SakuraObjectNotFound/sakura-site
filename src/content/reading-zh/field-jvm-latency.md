---
category: "technology"
weight: 33
publicDomain: false
sourceUrl: "https://docs.oracle.com/en/java/javase/17/docs/api/jdk.jfr/jdk/jfr/Recording.html"
sourceDate: "2026-12-22"
title: "线上慢了半秒，怎样把 JVM 事件对回那次请求"
description: "把请求时间线、分配抽样、垃圾回收和部署产物放到同一份诊断记录里。"
byline: "objectnotfound"
signal: "JEP 328 · JEP 349 · JEP 331 · JEP 377 · JEP 439 · JEP 484 · JEP 315"
sourceLabel: "对照文档 · JEP 328"
readBasis: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNote: "一条请求花了 520 毫秒，连接等了 300，又逮着一次 12 毫秒的暂停。数字往报告里一填，我居然挺高兴，离交代清楚又近了一点。把两条线画在一起才发现，刚才那 12 毫秒已经交代过一回了。"
question: "图上还有 220 毫秒空着，值班同事得交班了。现在能把“连接池太小”写进结论吗？哪一笔证据值得请下一班接着找？"
---

一条请求用了 520 毫秒，其中 300 毫秒在等连接。同期发生一次 12 毫秒的暂停，全部落在等待区间。把这两段时间直接相加就会重复扣除 12 毫秒。先画出区间并集，再查剩余的 220 毫秒经过了哪些线程和代码，最后核对部署机型。

<span id="case-038-jep-328"></span>

## JEP 328 · 用飞行记录器对齐一次停顿

围绕一次已知的慢请求录一小段，把请求区间与分配、锁和垃圾回收事件按时间对齐。再看持续时间和栈信息，判断该沿哪条线索往下查。

若请求覆盖第 10.000 到 10.180 秒，从 10.200 秒开始的 40 毫秒事件就解释不了这一段。与请求重叠的事件只是候选线索，接下来还要看线程与栈。

一次 180 毫秒的请求和一段 5 毫秒的停顿恰好重叠。即使这 5 毫秒全算进去，还有 175 毫秒要解释。

[Oracle · JDK 17 · Recording.dump](https://docs.oracle.com/en/java/javase/17/docs/api/jdk.jfr/jdk/jfr/Recording.html)

<span id="case-042-jep-349"></span>

## JEP 349 · 一边运行一边订阅 JFR 事件

先只打开一种事件，在短时间窗口内计数。回调里尽量少做工作，否则消费者自身的处理延迟也会进入观测结果。

同时保留事件时间和消费端收到它的时间。一批较早事件一起抵达时，看两者之差，便能解释为什么原始时间戳很准，告警却来得晚。

在事件里写入完成时刻，回调另记接收时刻。两者相减得到观测延迟，别把这段延迟加到业务方法的耗时里。

[Oracle · JDK 17 · RecordingStream.onEvent](https://docs.oracle.com/en/java/javase/17/docs/api/jdk.jfr/jdk/jfr/consumer/RecordingStream.html)

<span id="case-040-jep-331"></span>

## JEP 331 · 从抽样分配看是谁在造对象

对同一批输入跑两次，比较占比高的调用点。读结果时要分清这段时间创建得多的对象，以及运行后还在堆上存活的对象。

假设报表格式化器贡献了大批分配样本。任务结束后，再单独检查仍被保留的实例。短命字符串即使大多已消失，创建时仍占用了分配带宽。

给每条请求都分配一个临时数组，结束时只保留一个小计数器。分配热点可能在数组那一行，长期增长却来自不断增多的计数器。

[Oracle · JDK 17 · JVM TI · SampledObjectAlloc](https://docs.oracle.com/en/java/javase/17/docs/specs/jvmti.html#SampledObjectAlloc)

<span id="case-047-jep-377"></span>

## JEP 377 · 把 ZGC 停顿时间放回整条请求里

ZGC 把大量回收工作放到并发阶段。用固定请求负载做对照，在回收期间同时记录尾延迟、CPU 使用率与堆占用，再看应用实际得到什么。

两组配置可能停顿分位数相近，吞吐量却差很多。在相同预热和输入负载下，把每秒请求数、CPU 余量与请求 p99 延迟放在一起看。

假设从请求到达到响应写完共花了 240 毫秒，只有一次 2 毫秒的 GC 停顿落在其中。再把连接池借出连接的时刻标在同一条时间轴上，看看最久的一段等待发生在哪里。

[Oracle · JDK 17 · ZGC](https://docs.oracle.com/en/java/javase/17/gctuning/z-garbage-collector1.html)

<span id="case-061-jep-439"></span>

## JEP 439 · 分代 ZGC 会把收集工作花在哪里

准备一个长期驻留的索引，加上一批很快消亡的请求对象。固定吞吐量比较回收活动和 CPU 成本，同时记录堆大小与运行时版本。

轮次之间保留索引，只重置请求输入。若每轮把所有数据都重建一遍，基准测到的对象年龄分布可能已与线上服务不同。

把每秒分配的字节和每轮仍存活的字节分两列。短命请求激增时，前一列可能先翻倍，后一列几乎不动。

[Oracle · JDK 21 · Generational ZGC](https://docs.oracle.com/en/java/javase/21/gctuning/z-garbage-collector2.html)

<span id="case-067-jep-484"></span>

## JEP 484 · 直接读一个 class 文件的方法清单

编译一个含两个重载的小类，直接列出方法名和描述符，无须先把它作为应用类载入。仅凭方法名不足以区分两条记录。

两个叫 read 的方法若描述符分别为 ()I 和 (I)I，它们的参数表不同。以类、方法名和描述符共同作为标识，报告就能保留两行而不会互相覆盖。

用一条断言复核报告。`read()` 对应 `()I`，`read(int)` 对应 `(I)I`。若按方法名聚合之后只剩一行，检查索引键。

[Oracle · JDK 24 · java.lang.classfile · ClassModel](https://docs.oracle.com/en/java/javase/24/docs/api/java.base/java/lang/classfile/package-summary.html)

<span id="case-033-jep-315"></span>

## JEP 315 · 同一段数学代码在 AArch64 上怎样执行

解析文本和大量求三角函数的程序受益可能不同。比较时把处理器型号与真正占时间的方法记下来。

对数值循环，给它变化的输入并把结果送入校验和。若编译器可以把整个循环消掉，耗时就无法说明内建实现的成本。

试把一批角度的正弦值累加，另跑一遍只做累加的循环。即使两台机器的差距都出现在前一轮，也要查热点指令，才能判断它们各自走了哪条计算路径。

[OpenJDK 11+28 · HotSpot · AArch64 · macroAssembler_aarch64_trig.cpp](https://github.com/openjdk/jdk/blob/jdk-11%2B28/src/hotspot/cpu/aarch64/macroAssembler_aarch64_trig.cpp)
