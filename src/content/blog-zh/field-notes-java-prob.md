---
title: "同一批样本，为什么两个超限比例都对？"
description: "从一百条请求里筛出超过 200 毫秒的四十条。再问超过 500 毫秒的十条占哪一组的几成。"
pubDate: "2026-12-12"
updatedDate: "2026-12-26"
tags: ["Java", "Probability", "Commons Math"]
draft: false
featured: false
---
一张监控图显示 10%，另一张显示 25%。两张图选的是同一分钟，连最慢那条请求的 ID 都一样。先核对进入统计的请求数。

## 画三格就够了

一百次请求中，60 次耗时不超过 200 毫秒，30 次落在 `(200, 500]`，10 次超过 500 毫秒。产品经理问所有请求中有多少比例超过 500 毫秒，答案是 `10 / 100`。值班同事只看超过 200 毫秒的请求，其中超过 500 毫秒的比例是 `10 / 40`。两人分子里都是那 10 次请求。

## 把条件写进 Java 代码

对原始请求计数时，分母为零代表没有可用样本。把下面的代码存成 `SlowRequests.java`，在这个目录用 JDK 17 执行 `java SlowRequests.java`。三行结果应依次为 `0.5`、`no sample` 和 `0.0`。`OptionalDouble.empty()` 让仪表板有机会显示“暂无慢请求”。

```java
class SlowRequests {
    static java.util.OptionalDouble severeAmongSlow(long[] millis) {
        long slow = 0, severe = 0;
        for (long ms : millis) {
            if (ms > 200) slow++;
            if (ms > 500) severe++;
        }
        return slow == 0 ? java.util.OptionalDouble.empty()
                         : java.util.OptionalDouble.of((double) severe / slow);
    }

    public static void main(String[] args) {
        for (long[] sample : new long[][] {{200, 500, 501}, {200}, {500}}) {
            var rate = severeAmongSlow(sample);
            System.out.println(rate.isPresent() ? rate.getAsDouble() : "no sample");
        }
    }
}
```

先把 `200、500、501` 三个耗时填进数组。200 没超过第一道线，500 只进慢请求列表，501 同时超过两道线。方法应返回 0.5，因为两次慢请求里有一次超过 500 毫秒。再只传一个 200，结果应为空。最后只传一个 500，结果才是 0。

## 从观测值换成分布

[贝塔分布算例](/zh/labs/java-prob/?case=java-prob-beta-conditional)里换了个问题。已知转化率超过 0.2，它超过 0.5 的概率是多少？

要是手头有一百条观测，仍可以像上面那样数两遍。这里手头只有一条分布曲线。`F(0.2)` 给出转化率不超过 0.2 的概率，所以超过 0.2 的那一份是 `1-F(0.2)`。其中超过 0.5 的有 `1-F(0.5)`。两者相除，得到 `(1-F(0.5))/(1-F(0.2))`。形状参数取 2 和 5 时，约为 16.69%。

[Commons Math 3.6.1 · RealDistribution](https://commons.apache.org/proper/commons-math/javadocs/api-3.6.1/org/apache/commons/math3/distribution/RealDistribution.html)

## 报警条件多一个等号会怎样

看[泊松分布的两个门槛](/zh/labs/java-prob/?case=java-prob-poisson-band&with=java-prob-poisson-conditional#inspect)。每分钟平均 4 次，恰好 6 次的概率是 `exp(-4) × 4⁶ / 6!`，约 10.42%。假设每分钟独立判断一次，触发后不合并也不静默。把“超过 6 次”改成“至少 6 次”，每千分钟预计多约 104 个触发报警的分钟。

我会给监控代码补三条固定输入，分别是 5、6、7。先看值为 6 的那条在哪张表里，再拿分布估算值班负担。

## 读后有感

给两张图都画个 0%，看上去挺省地方。可一张图里只有一条 200 毫秒的请求，另一张只有一条 500 毫秒的。问一句“慢的那批有几个”，才发现有一张连“那批”都凑不出来。

## 思考

只看慢请求里严重超限的比例。有三条记录，200、500、501 毫秒。严重超限始终指超过 500 毫秒。慢请求从“超过 200”改成“至少 200”，修改前后各有几条进分母？比例降了，哪条请求真的快了？
