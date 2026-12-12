---
title: "离散均匀分布实算：超过门槛的概率"
description: "调度器在整数槽位 2 到 8 之间等概率分配。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-05-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **42.857143%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformIntegerDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformIntegerDistribution(2, 8);
        double value = 1.0 - d.cumulativeProbability(5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.42857143
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · UniformIntegerDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformIntegerDistribution.java)
- [离散均匀分布实算：计算中间一半的跨度](/zh/blog/java-prob-uniforminteger-iqr/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
两个端点都是可选槽位，容量计算要把上界也算进去。

## 思考
如果门槛恰好等于一个常见观测值，告警的比较符应该怎样选？
