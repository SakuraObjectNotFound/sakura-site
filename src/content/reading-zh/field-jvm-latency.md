---
category: "technology"
weight: 33
publicDomain: false
sourceUrl: "https://docs.oracle.com/en/java/javase/17/docs/api/jdk.jfr/jdk/jfr/Recording.html"
sourceDate: "2026-12-22"
title: "线上慢了半秒，怎样把 JVM 事件对回那次请求"
description: "一条 520 毫秒请求，等连接占了 300 毫秒。把 12 毫秒的 JVM 暂停画回原位，查清交班时还有多少时间没解释。"
byline: "objectnotfound"
signal: "JEP 328 · JEP 349 · JEP 331 · JEP 377 · JEP 439 · JEP 484 · JEP 315"
sourceLabel: "对照文档 · JEP 328"
readBasis: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNote: "一条请求花了 520 毫秒，连接等了 300，又逮着一次 12 毫秒的暂停。数字往报告里一填，我居然挺高兴，离交代清楚又近了一点。把两条线画在一起才发现，刚才那 12 毫秒已经交代过一回了。"
question: "交班前又来一条长度相同的请求。等连接仍在第 80 到 380 毫秒，暂停却挪到了 375 到 387 毫秒。现在还有多少时间没标上？能据此断定请求被暂停拖慢了几毫秒吗？"
---
交班单上写着“这趟请求跑了 520 毫秒”。下面还有两行，等连接 300 毫秒，运行 Java 程序的虚拟机（JVM）暂停 12 毫秒。同事在旁边批了个算式，520 − 300 − 12 = 208。这 208 毫秒花在哪里，他要我下班前找出来。

我先找那 12 毫秒。

这是练习用的模拟时间线。所有时刻相对请求开始，同一单位、同一时间基准。

| 事件 | 开始（毫秒） | 结束（毫秒） | 历时 |
| --- | --- | --- | --- |
| 请求 | 0 | 520 | 520 |
| 等连接 | 80 | 380 | 300 |
| JVM 暂停 | 210 | 222 | 12 |

暂停完全落在等待里面。把已经标过的区间涂一次色，只有 80 到 380 这一段。左边还剩 80，右边还有 140，一共 **220 毫秒**。

下一班可以先看 380 到 520 这段。按请求编号找连接到手后的第一条记录，再对照执行线程、栈和返回时间。单凭这张表还无法说明暂停究竟延长了多少等待，更看不出连接池该加几个名额。

## 把 JFR 事件对回请求时钟

<span id="case-038-jep-328"></span>

### JEP 328 · 用飞行记录器对齐一次停顿

JFR 是 Java 飞行记录器。先看记录是否覆盖这次请求，再找事件发生时刻和持续时间。把事件与应用日志换到同一时间基准，保留原有精度。没有请求编号的事件，可以借线程和栈缩小范围，仍要标明关联依据。

把暂停的起点改到第 530 毫秒试试。它出现在这份录制里，却已经晚于请求结束。先筛时间，再谈因果，能省掉一段追错线程的工夫。

[Oracle · JDK 17 · Recording.dump](https://docs.oracle.com/en/java/javase/17/docs/api/jdk.jfr/jdk/jfr/Recording.html)

<span id="case-042-jep-349"></span>

### JEP 349 · 一边运行一边订阅 JFR 事件

先只打开一种事件，在短时间窗口内计数。回调里尽量少做工作，否则消费者自身的处理延迟也会进入观测结果。

同时保留事件时间和消费端收到它的时间。一批较早事件一起抵达时，看两者之差，便能解释为什么原始时间戳很准，告警却来得晚。

在事件里写入完成时刻，回调另记接收时刻。两者相减得到观测延迟，别把这段延迟加到业务方法的耗时里。

[Oracle · JDK 17 · RecordingStream.onEvent](https://docs.oracle.com/en/java/javase/17/docs/api/jdk.jfr/jdk/jfr/consumer/RecordingStream.html)

## 判断哪些分配和回收值得追

<span id="case-040-jep-331"></span>

### JEP 331 · 从抽样分配看是谁在造对象

对同一批输入跑两次，比较占比高的调用点。读结果时要分清这段时间创建得多的对象，以及运行后还在堆上存活的对象。

假设报表格式化器贡献了大批分配样本。任务结束后，再单独检查仍被保留的实例。短命字符串即使大多已消失，创建时仍占用了分配带宽。

给每条请求都分配一个临时数组，结束时只保留一个小计数器。分配热点可能在数组那一行，长期增长却来自不断增多的计数器。

[Oracle · JDK 17 · JVM TI · SampledObjectAlloc](https://docs.oracle.com/en/java/javase/17/docs/specs/jvmti.html#SampledObjectAlloc)

<span id="case-047-jep-377"></span>

### JEP 377 · 把 ZGC 停顿时间放回整条请求里

ZGC 把大量回收工作放到并发阶段。用固定请求负载做对照，在回收期间同时记录尾延迟、CPU 使用率与堆占用，再看应用实际得到什么。

两组配置可能停顿分位数相近，吞吐量却差很多。在相同预热和输入负载下，把每秒请求数、CPU 余量与请求 p99 延迟放在一起看。

假设从请求到达到响应写完共花了 240 毫秒，只有一次 2 毫秒的 GC 停顿落在其中。再把连接池借出连接的时刻标在同一条时间轴上，看看最久的一段等待发生在哪里。

[Oracle · JDK 17 · ZGC](https://docs.oracle.com/en/java/javase/17/gctuning/z-garbage-collector1.html)

<span id="case-061-jep-439"></span>

### JEP 439 · 分代 ZGC 会把收集工作花在哪里

准备一个长期驻留的索引，加上一批很快消亡的请求对象。固定吞吐量比较回收活动和 CPU 成本，同时记录堆大小与运行时版本。

轮次之间保留索引，只重置请求输入。若每轮把所有数据都重建一遍，基准测到的对象年龄分布可能已与线上服务不同。

把每秒分配的字节和每轮仍存活的字节分两列。短命请求激增时，前一列可能先翻倍，后一列几乎不动。

[Oracle · JDK 21 · Generational ZGC](https://docs.oracle.com/en/java/javase/21/gctuning/z-garbage-collector2.html)

## 只在部署后变慢，再核对产物和机器

<span id="case-067-jep-484"></span>

### JEP 484 · 直接读一个 class 文件的方法清单

编译一个含两个重载的小类，直接列出方法名和描述符，无须先把它作为应用类载入。仅凭方法名不足以区分两条记录。

两个叫 read 的方法若描述符分别为 ()I 和 (I)I，它们的参数表不同。以类、方法名和描述符共同作为标识，报告就能保留两行而不会互相覆盖。

用一条断言复核报告。`read()` 对应 `()I`，`read(int)` 对应 `(I)I`。若按方法名聚合之后只剩一行，检查索引键。

[Oracle · JDK 24 · java.lang.classfile · ClassModel](https://docs.oracle.com/en/java/javase/24/docs/api/java.base/java/lang/classfile/package-summary.html)

<span id="case-033-jep-315"></span>

### JEP 315 · 同一段数学代码在 AArch64 上怎样执行

解析文本和大量求三角函数的程序受益可能不同。比较时把处理器型号与真正占时间的方法记下来。

对数值循环，给它变化的输入并把结果送入校验和。若编译器可以把整个循环消掉，耗时就无法说明内建实现的成本。

试把一批角度的正弦值累加，另跑一遍只做累加的循环。即使两台机器的差距都出现在前一轮，也要查热点指令，才能判断它们各自走了哪条计算路径。

[OpenJDK 11+28 · HotSpot · AArch64 · macroAssembler_aarch64_trig.cpp](https://github.com/openjdk/jdk/blob/jdk-11%2B28/src/hotspot/cpu/aarch64/macroAssembler_aarch64_trig.cpp)

若耗时只出现在页面端，先分开记录服务器返回与屏幕绘制。 [一次网页刷新经过三代 HTTP，哪些证据还能对上](/zh/reading/field-http-delivery/)
