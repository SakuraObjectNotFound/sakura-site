---
title: "在时间线取最近一条已生效配置"
description: "配置排了一长队，先问问谁的生效时间已经到了。版本只在几个离散时刻切换，查询时取不晚于请求时刻的最后一个键。"
pubDate: 2026-01-17
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-01-17，本文首次发布于 2026-12-12。

版本只在几个离散时刻切换，查询时取不晚于请求时刻的最后一个键。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","3","7"}) {
            System.out.println(new TreeSet<>(List.of(2,3,6)).floor(Integer.parseInt(s)));
        }
    }
}
```

## 核对输出

```text
null
3
6
```

## 一条已过期的配置仍然离你最近

配置 A 在第 2 分钟生效，第 5 分钟失效。配置 B 到第 7 分钟才接班。我故意留下两分钟空档，看时间线查询会不会悄悄给 A 续期。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
record Rule(String name, int end) {}
var rules = new TreeMap<Integer, Rule>();
rules.put(2, new Rule("A", 5));
rules.put(7, new Rule("B", 10));
for (int t : new int[]{1, 2, 4, 5, 6, 7, 10}) {
    var e = rules.floorEntry(t);
    String value = e != null && t < e.getValue().end()
        ? e.getValue().name() : "gap";
    System.out.println(t + " " + value);
}
```

**新增输出**

```text
1 gap
2 A
4 A
5 gap
6 gap
7 B
10 gap
```

查找保证起点不晚于请求，结束时间要另外核对。第 5 分钟仍能找到 A 的起点，严格小于结束时间这一关却过不了。第 7 分钟可以立即用 B，起点包含在区间里。

这个办法假定区间互不重叠。若 A 持续到 12，而 B 在 10 结束，第 11 分钟可能要恢复 A。此时只看一个前驱就会漏掉它，应在录入时排除重叠或明确覆盖规则。

## 资料与延伸阅读

- [Java SE 17 · TreeSet](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/TreeSet.html)
- [在检索评测里还原当时可见的版本](/zh/blog/java-rag-freshness/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [搜索词中的组合重音如何对齐](/zh/blog/java-workshop-nfc/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

最早记录之前的查询会得到空值；这个分支适合承接默认配置。

## 思考

第一条配置生效之前收到请求，返回空值和沿用默认配置会带来什么区别？
