---
title: "帕斯卡分布实算：换算一千个窗口的超限次数期望"
description: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
pubDate: 2026-02-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

每 1,000 次预计超限的次数约为 **167.2897536**。

## 用 Java 计算
把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PascalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PascalDistribution(3, 0.4);
        double value = 1000 * (1.0 - d.cumulativeProbability(7));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
167.28975360
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [帕斯卡分布实算：检查中位门槛的实际覆盖率](/zh/blog/java-prob-pascal-median-check/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
这条计数轴只记失败。排班需要总尝试数时，还要加上三次成功。

## 思考
如果上午和晚上的流量分布不同，该如何合并两段的期望计数？
