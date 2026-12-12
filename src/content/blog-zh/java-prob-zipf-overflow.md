---
title: "齐普夫分布实算：换算一千个窗口的超限次数期望"
description: "30 个键按热度排名，指数为 1.3 的查找负载。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
pubDate: 2026-11-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-11-25，本文首次发布于 2026-12-12。

30 个键按热度排名，指数为 1.3 的查找负载。

## 从模型假设写到 Java 算式
把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。

安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ZipfDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ZipfDistribution(30, 1.3);
        double value = 1000 * (1.0 - d.cumulativeProbability(7));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 复算这个数值

```text
228.44208705
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ZipfDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ZipfDistribution.java)
- [齐普夫分布实算：计算中间一半的跨度](/zh/blog/java-prob-zipf-iqr/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
排名从一开始。把未出现的键当作排名零会改变整个映射。

## 思考
如果上午和晚上的流量分布不同，该如何合并两段的期望计数？
