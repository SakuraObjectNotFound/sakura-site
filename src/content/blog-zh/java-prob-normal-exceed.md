---
title: "正态分布实算：超过门槛的概率"
description: "正常负载时一次批处理耗时，均值 12 毫秒，标准差 2 毫秒。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-09-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-09-26，本文首次发布于 2026-12-12。

正常负载时一次批处理耗时，均值 12 毫秒，标准差 2 毫秒。

## 从模型假设写到 Java 算式
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NormalDistribution(12, 2);
        double value = 1.0 - d.cumulativeProbability(12.5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 复算这个数值

```text
0.40129367
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · NormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NormalDistribution.java)
- [正态分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-normal-overflow/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
分布左右对称，生产样本若有长尾，先从慢请求单独画图。

## 思考
如果门槛恰好等于一个常见观测值，告警的比较符应该怎样选？
