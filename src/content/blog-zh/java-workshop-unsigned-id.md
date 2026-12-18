---
title: "读取超出有符号上限的 32 位 ID"
description: "协议把最高位也用于编号，Java int 容器保留位模式，显示时需要无符号解释。"
pubDate: 2026-01-22
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

把最高位刚亮起的 32 位编号传进 Java，有符号 int 会读成负数。若清单仍按有符号值排序，新编号就会跑到最前面。

## Java 17 · `java Demo.java`

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2147483648","4294967295","0"}) {
            System.out.println(Integer.toUnsignedLong(Integer.parseUnsignedInt(s)));
        }
    }
}
```

**输出**

```text
2147483648
4294967295
0
```

## 翻到第 2147483648 条，排序突然掉头

我把四个相邻区间里的编号一起排序。接口声明它们是无符号数，客户端却把游标存在普通整数里。最容易漏测的就是从最大正数跨向最高位为一的那一步。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
int[] ids = {0, Integer.MAX_VALUE, Integer.MIN_VALUE, -1};
java.util.Arrays.sort(ids);
for (int id : ids)
    System.out.println(Integer.toUnsignedString(id));
System.out.println(Integer.compareUnsigned(Integer.MIN_VALUE, Integer.MAX_VALUE));
```

**新增输出**

```text
2147483648
4294967295
0
2147483647
1
```

输出已经按无符号格式打印，顺序依然是有符号排序留下的顺序。最后一行的 1 表示跨过最高位后的编号理应更大。改打印方法只能修标签，无法回头改变比较时发生的事。

我会先把编号无损扩到长整数，再让排序、过滤下一页和生成游标使用同一数域。验收时把页长设为二，合并两页后逐项检查顺序和唯一性。

## 资料与延伸阅读

- [Java SE 17 · Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html)
- [从二分查找的负值还原插入点](/zh/blog/java-workshop-binary-search/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [在时间线取最近一条已生效配置](/zh/blog/java-workshop-tree-floor/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

序列化回数据库前确认列的数值范围。

## 思考

把 4294967295 写到只接收有符号 32 位数的接口里，接收端会怎样解释同一组比特？
