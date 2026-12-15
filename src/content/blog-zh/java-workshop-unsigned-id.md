---
title: "读取超出有符号上限的 32 位 ID"
description: "编号长得太大，Java 读出来怎么还带了负号？协议把最高位也用于编号，Java int 容器保留位模式，显示时需要无符号解释。"
pubDate: 2026-01-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-01-22，本文首次发布于 2026-12-12。

协议把最高位也用于编号，Java int 容器保留位模式，显示时需要无符号解释。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2147483648","4294967295","0"}) {
            System.out.println(Integer.toUnsignedLong(Integer.parseUnsignedInt(s)));
        }
    }
}
```

## 核对输出

```text
2147483648
4294967295
0
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [在时间线取最近一条已生效配置](/zh/blog/java-workshop-tree-floor/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

序列化回数据库前确认列的数值范围。

## 思考

把 4294967295 写到只接收有符号 32 位数的接口里，接收端会怎样解释同一组比特？
