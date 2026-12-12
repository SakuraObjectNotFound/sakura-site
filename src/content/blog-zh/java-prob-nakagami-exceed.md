---
title: "中上分布实算：超过门槛的概率"
description: "形状 2、展布参数 3 的非负幅度。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-03-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **55.78254%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NakagamiDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NakagamiDistribution(2, 3);
        double value = 1.0 - d.cumulativeProbability(1.5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.55782540
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · NakagamiDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NakagamiDistribution.java)
- [中上分布实算：计算中间一半的跨度](/zh/blog/java-prob-nakagami-iqr/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
展布对应幅度平方的期望，输入功率与幅度的单位要分开。

## 思考
如果门槛恰好等于一个常见观测值，告警的比较符应该怎样选？
