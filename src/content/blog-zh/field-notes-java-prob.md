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

对原始请求计数时，分母为零代表没有可用样本。下面这段方法可以直接放进 Java 17 的类里。`OptionalDouble.empty()` 让仪表板有机会显示“暂无慢请求”。

```java
static java.util.OptionalDouble severeAmongSlow(long[] millis) {
    long slow = 0, severe = 0;
    for (long ms : millis) {
        if (ms > 200) slow++;
        if (ms > 500) severe++;
    }
    return slow == 0 ? java.util.OptionalDouble.empty()
                     : java.util.OptionalDouble.of((double) severe / slow);
}
```

## 从观测值换成分布

[贝塔分布算例](/zh/labs/java-prob/?case=java-prob-beta-conditional) 把条件改为转化率超过 0.2，目标是超过 0.5。设累计概率为 `F`，由于满足后者的样本也满足前者，答案是 `(1-F(0.5))/(1-F(0.2))`。在形状参数 2 和 5 下约为 16.69%。这里的变量是转化率，示例中的毫秒数只用于演示计数。

[Commons Math 3.6.1 · RealDistribution](https://commons.apache.org/proper/commons-math/javadocs/api-3.6.1/org/apache/commons/math3/distribution/RealDistribution.html)

## 报警条件多一个等号会怎样

看[泊松分布的两个门槛](/zh/labs/java-prob/?case=java-prob-poisson-band&with=java-prob-poisson-conditional#inspect)。每分钟平均 4 次，恰好 6 次的概率是 `exp(-4) × 4⁶ / 6!`，约 10.42%。假设每分钟独立判断一次，触发后不合并也不静默。把“超过 6 次”改成“至少 6 次”，每千分钟预计多约 104 个触发报警的分钟。

我会给监控代码补三条固定输入，分别是 5、6、7。先看值为 6 的那条在哪张表里，再拿分布估算值班负担。

## 读后有感

同一批请求，开会的人说一成，写周报的人说四分之一。我很想把两张截图往左拖一拖，看看谁把筛选框裁掉了。那四十条慢请求，刚好够换个分母。

## 思考

同一分钟的 10% 和 25% 要发到同一个群里，又不能附图。两个数字各配一句话，你怎么写，能让同事看清算的是哪些请求、再自己除一遍？
