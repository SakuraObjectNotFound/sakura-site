---
title: "跨年、换钟和负时间，Java 报表怎样划分一天"
description: "从时间戳还原本地日期，用半开区间检查小时桶、自然月和周报。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "JDK 17"]
draft: false
---
报表里少了一笔深夜订单。先把日期锁在纽约的 2024 年 11 月 3 日。这天凌晨，墙上的钟要走两次一点半，营业日到底该取哪一段？

先找两条边界。当天当地零点是 11 月 3 日 04:00 UTC，次日当地零点是 11 月 4 日 05:00 UTC。两者相隔 25 小时。若从第一个零点只往后加 24 小时，报表就会在当地 23:00 提前收摊。

把下面三笔按纽约时间填进相邻两天的报表，先用笔画条线，再看答案。

| 付款时刻 | 归属日期 |
| --- | --- |
| 11 月 3 日 23:59:59.999 | 11 月 3 日 |
| 11 月 4 日 00:00:00.000 | 11 月 4 日 |
| 11 月 4 日 00:00:00.001 | 11 月 4 日 |

查询条件写成 `start <= paidAt && paidAt < nextStart`。先按业务时区分别求当天和下一天的起点，再把两个时刻拿去比较。上一张表收一笔，下一张收两笔，正好在零点付款的人只出现一次。数据库即使能存到微秒，也不用猜“当天最后一刻”是几分几秒。

下面先对照两次一点半各自的 UTC 时间。再拿元旦检查文件名，拿纪元前一毫秒检查时间换算。这样查错时，账单日期和时间单位就各有一个可复验的例子。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-workshop-dst-hours` 试换钟，或进入 `java-workshop-epoch` 试纪元换算。在选定目录运行 `java Demo.java`，把结果和 `expected.txt` 比对。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-workshop-dst-hours"></span>

## 把两次凌晨一点半放回同一条时间线

我给纽约的值班记录排时间，发现两条记录都写着 2024 年 11 月 3 日 01:30。按文本去重会少一条。这个本地时间有两个合法偏移量，把它们都取出来，才知道两次打卡隔了多久。

```java
var zone = ZoneId.of("America/New_York");
var wall = LocalDateTime.parse("2024-11-03T01:30");
for (var offset : zone.getRules().getValidOffsets(wall))
    System.out.println(offset + " " + wall.toInstant(offset));
var gap = LocalDateTime.parse("2024-03-10T02:30");
System.out.println(zone.getRules().getValidOffsets(gap).size());
```

**完整程序输出的第 4 至 6 行**

```text
-04:00 2024-11-03T05:30:00Z
-05:00 2024-11-03T06:30:00Z
0
```

偏移量 `-04:00` 表示当地钟比 UTC（协调世界时）慢四小时。把当地的 01:30 加上四小时，就读懂了第一行末尾的 `05:30:00Z`，Z 表示 UTC。换成 `-05:00` 要加五小时，同一个钟面读数晚了整整一小时。最后那个 0 数的是春天 3 月 10 日 02:30 有几个合法偏移量。那天时钟往前拨，跳过了这个时刻。

对已经发生的事件，我会保留时间点以及原始时区。预约表单遇到两个偏移就让人选择，遇到缺口就要求改时间。日报按当地两次午夜划界，边界处的事件只交给后一天。

完整示例 · `java-workshop-dst-hours/Demo.java`

再添一笔纽约当地时间 23:30 下的订单，让它过两次筛子。先用当天零点加 24 小时作结束时刻，恰好踩线的订单留给下一张表，再用次日当地零点。前者在 23:00 已经关门，后者还能把这笔单收进来。两张相邻报表共用同一条边界，才不会在换班时空出一小时。

<span id="case-java-workshop-iso-week"></span>

## 十二月最后一张单，跑进了一月第一周

我把年末的三张单按周装订。财务给我的要求很朴素，周一到周日只能装成一册。先打印错配的键，再把年和周号都交给 ISO 规则。

```java
for (String s : new String[]{"2018-12-31","2019-01-01","2019-12-30"}) {
    var date = LocalDate.parse(s);
    int week = date.get(IsoFields.WEEK_OF_WEEK_BASED_YEAR);
    int year = date.get(IsoFields.WEEK_BASED_YEAR);
    System.out.printf("%d-W%02d %d-W%02d%n", date.getYear(), week, year, week);
}
```

**完整程序输出的第 4 至 6 行**

```text
2018-W01 2019-W01
2019-W01 2019-W01
2019-W01 2020-W01
```

第一列同时犯了两种错。相邻的前两天被拆开，相隔近一年的后两天反而合并。第二列解决了这两个问题。手算时可以找该周的星期四，它所在的日历年就是这一周所属的 ISO 周年。

我的报表会同时落下周一的实际日期。对账时即便另一套系统显示的周号不同，仍可直接比较它覆盖的七个本地日期。

完整示例 · `java-workshop-iso-week/Demo.java`

<span id="case-java-workshop-epoch"></span>

## 一毫秒怎样被挪到下一秒

历史事件的交换格式有两个字段，整秒和 0 到 999 的毫秒偏移。我故意把向零取整的商与非负余数拼在一起，看看一次看似无害的修正会丢掉什么。

```java
import java.time.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"-1","0","1001"}) {
            System.out.println(Instant.ofEpochMilli(Long.parseLong(s)).getEpochSecond());
        }

        for (long ms : new long[]{-1001, -1000, -1, 1}) {
            long s = Math.floorDiv(ms, 1000);
            long r = Math.floorMod(ms, 1000);
            long mixed = ms / 1000 * 1000 + r;
            System.out.println(s + " " + r + " " + (mixed - ms));
            if (Instant.ofEpochSecond(s, r * 1000000).toEpochMilli() != ms)
                throw new AssertionError(ms);
        }
    }
}
```

```text
-1
0
1
-2 999 1000
-1 0 0
-1 999 1000
0 1 0
```

前三行只打印整秒。看第一行，离计时起点还差 1 毫秒，已经落在第 −1 秒里。接下来的四行才分三列，依次是整秒、毫秒偏移和拼错后多出来的毫秒数。

找输出里的 `-1 999 1000`。原数 −1 毫秒可以拆成 −1000 + 999。若用 Java 整数除法算 `-1 / 1000`，商是 0。再配上那 999，时间就从起点前 1 毫秒跑到了起点后 999 毫秒，足足差一秒。恰好负一秒的输入反倒查不出这个毛病。

我用往返转换检查值，再单独断言偏移的范围。只做往返，某些接受负偏移的内部实现也会通过，到对接只收非负数的系统时才露馅。

完整示例 · `java-workshop-epoch/Demo.java`

<span id="case-java-workshop-duration-part"></span>

## 倒计时归零后，任务真的结束了吗

队列面板按分钟显示剩余时间。还有 59 秒和已经超时 59 秒，若都写成 0，值班人根本看不出该处理哪一条。我先把四个零点附近的时长和一个跨小时的时长排在一起。

```java
for (long sec : new long[]{-61, -59, 0, 59, 3661}) {
    var d = Duration.ofSeconds(sec);
    System.out.println(sec + " " + d.toMinutes() + " "
        + d.toMinutesPart() + " " + d.isNegative());
}
```

**完整程序输出的第 4 至 8 行**

```text
-61 -1 -1 true
-59 0 0 true
0 0 0 false
59 0 0 false
3661 61 1 false
```

总分钟向零截断，小于一分钟的正负值都会失掉方向。最后一行倒是保住了方向，却把总分钟 61 和小时内的 1 分暴露在同一张表里。字段只叫 `minutes`，下一位接手的人很容易猜错。

我把到期判断放在格式化之前。若约定恰好到点就过期，条件是负数或零。界面给尚余 59 秒的记录显示“不足一分钟”，给另一侧明确写上“已超时”。

完整示例 · `java-workshop-duration-part/Demo.java`

<span id="case-java-workshop-period"></span>

## 每月三十一日的提醒，到了三月去哪了

订阅从一月最后一天开始。二月如期收到提醒，三月却提前两天响了。我把“从上次继续”和“从签约日重算”写成两条并行时间线。

```java
var anchor = LocalDate.of(2024, 1, 31);
var cursor = anchor;
for (int month = 1; month <= 4; month++) {
    cursor = cursor.plusMonths(1);
    System.out.println(cursor + " " + anchor.plusMonths(month));
}
```

**完整程序输出的第 4 至 7 行**

```text
2024-02-29 2024-02-29
2024-03-29 2024-03-31
2024-04-29 2024-04-30
2024-05-29 2024-05-31
```

第一次推进时，二月不存在 31 日，两种算法都落在 29 日。继续从上次日期走，程序手里已经没有当初那个 31。四月和五月的结果说明，这个偏差不会自动愈合。

把起点换成 4 月 30 日还能发现第二层歧义。每月 30 日和每月最后一天在五月会分家。我的任务表保留起始日期、周期序号和月末标记，方便补跑时重建约定。

完整示例 · `java-workshop-period/Demo.java`

<span id="case-java-workshop-floor-bucket"></span>

## 第一班车在第十五秒发出

按整分钟聚合时，零点恰好是分界线。把采样器换成每分钟第 15 秒启动，分界线也要一起移动。我用 14 和 15 这两个邻居检查实现。

```java
for (long t : new long[]{-46, -45, 14, 15, 74, 75}) {
    long relative = t - 15;
    long id = Math.floorDiv(relative, 60);
    long start = id * 60 + 15;
    System.out.println(t + " " + start + " " + (t - start));
}
```

**完整程序输出的第 4 至 9 行**

```text
-46 -105 59
-45 -45 0
14 -45 59
15 15 0
74 15 59
75 75 0
```

每行依次给出事件时刻、桶起点和桶内偏移。14 秒仍属于从负 45 秒开始的桶。先减原点再取下整，最后把原点加回来，就能让每一行都满足起点不晚于事件、偏移小于 60。

测试滚动窗口时我会让相邻两桶各取左闭右开区间，再检查 75 只出现一次。极端时间戳另测减法溢出，分桶函数救不了已经绕回去的输入。

完整示例 · `java-workshop-floor-bucket/Demo.java`

<span id="case-java-workshop-floor-slot"></span>

## 延伸练习 · 同一个槽位已经换了三任住户

最近八条消息放在固定数组里。序号 2 写进槽 2，转一圈轮到 10 写，再转一圈，18 又把 10 盖掉了。偏巧这时读者来取 2。槽里明明有内容，程序凭什么说找不到？

```java
long[] tag = new long[8];
for (long seq = 0; seq <= 18; seq++)
    tag[Math.floorMod(seq, tag.length)] = seq;
for (long wanted : new long[]{2, 10, 11, 18}) {
    int slot = Math.floorMod(wanted, tag.length);
    System.out.println(wanted + " " + slot + " " + (tag[slot] == wanted));
}
```

**完整程序输出的第 4 至 7 行**

```text
2 2 false
10 2 false
11 3 true
18 2 true
```

写入 0 到 18 后，数组只剩 11 到 18。2、10、18 的余数都等于 2，只有最后一条仍在。取模回答地址问题，代次标签才能说明这个地址上的数据是否还属于请求。

实际启动时我会把空槽初始化为无效序号，免得默认的零冒充首条消息。这里单线程写完再读，多线程还需让标签和正文一起发布，否则读者可能读到新标签配旧正文。

完整示例 · `java-workshop-floor-slot/Demo.java`

## 参考资料

- [Java SE 17 · Instant](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Instant.html)
- [Java SE 17 · Duration](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Duration.html)
- [Java SE 17 · ZonedDateTime](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/ZonedDateTime.html)
- [Java SE 17 · Period](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Period.html)
- [Java SE 17 · IsoFields](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/temporal/IsoFields.html)
- [Java SE 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)

## 读后有感

少算一小时，日报照样准点发。碰巧那晚没人下单，连合计都对。我看还是给测试店找一位专挑深更半夜来买东西的顾客，23:30，早一分钟都不许他来。

## 思考

把这位夜猫子请早些来。纽约 2024 年 11 月 3 日，一张小票印着凌晨 01:10（−05:00），另一张是凌晨 01:50（−04:00）。照着文里的算法，把两笔付款按先后排好，中间隔了多久？
