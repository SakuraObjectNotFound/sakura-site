---
title: "表单怎样处理不换行空格"
description: "粘贴的空格会改变必填字段的结果，先用三个肉眼相似的字符串测一次。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-02-11，本文首次发布于 2026-12-12。

粘贴的空格会改变必填字段的结果，先用三个肉眼相似的字符串测一次。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{" ","\u2003","\u00a0"}) {
            System.out.println(s.isBlank());
        }
    }
}
```

## 核对输出

```text
true
true
false
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [看清表单编码中的加号和空格](/zh/blog/java-workshop-url-form/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
若产品将不换行空格也视为空白，应在前后端复用同一组样本。

## 思考
这三个返回值中，哪一个最应该作为回归用例？如果只保留它，还会漏掉哪种输入？
