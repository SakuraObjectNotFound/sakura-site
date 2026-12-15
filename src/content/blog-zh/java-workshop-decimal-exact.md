---
title: "将带尾零的整数精确还原"
description: "尾巴上的零剪掉了，原来的整数还能找回来吗？旧报表把计数写成小数文本，迁移时要接受尾零并拒绝真正的小数。"
pubDate: 2026-02-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-02-16，本文首次发布于 2026-12-12。

旧报表把计数写成小数文本，迁移时要接受尾零并拒绝真正的小数。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"12.00","0.0","-9.000"}) {
            System.out.println(new BigDecimal(s).toBigIntegerExact());
        }
    }
}
```

## 核对输出

```text
12
0
-9
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [表单怎样处理不换行空格](/zh/blog/java-workshop-blank/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

再送入 12.01 检查错误路径，不能让迁移脚本悄悄丢弃小数部分。

## 思考

把第一组输入的小数部分改成 .01，哪一步会拒绝转换？怎样把出错的行号保留下来？
