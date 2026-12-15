---
title: "用固定地区生成协议键"
description: "同一段协议键，换个地区设置竟然有了乡音。请求头适配器要在两台地区设置不同的机器上生成相同的 ASCII 键。"
pubDate: 2026-04-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-04-20，本文首次发布于 2026-12-12。

请求头适配器要在两台地区设置不同的机器上生成相同的 ASCII 键。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"ID","I","Index"}) {
            System.out.println(s.toLowerCase(Locale.ROOT));
        }
    }
}
```

## 核对输出

```text
id
i
index
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [年末订单怎样落到 ISO 周年](/zh/blog/java-workshop-iso-week/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

固定地区仅决定大小写规则，用户名等语言文本还要保留展示形式。

## 思考

客户把系统地区改为土耳其后，协议里的 ID 应继续写成哪个键？显示给用户的文字呢？
