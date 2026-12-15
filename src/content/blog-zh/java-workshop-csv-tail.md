---
title: "保留导入行末尾的空列"
description: "最后一列什么也没填，可它也占一个名额。设备导出行有固定三列，最后一列空值也要占位。本例约定字段中没有逗号或引号。"
pubDate: 2026-05-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-05-02，本文首次发布于 2026-12-12。

设备导出行有固定三列，最后一列空值也要占位。本例约定字段中没有逗号或引号。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"a,b,","a,,",",,"}) {
            System.out.println(s.split(",",-1).length);
        }
    }
}
```

## 核对输出

```text
3
3
3
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [多行备注末尾有几个空行](/zh/blog/java-workshop-lines/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

负数限制可以保留行尾空列，含引号的 CSV 需要识别引号的解析器。

## 思考

第三行只有两个逗号，为什么仍需保留三列？把最后一列映射到数据库时，空串与缺失字段该怎样处理？
