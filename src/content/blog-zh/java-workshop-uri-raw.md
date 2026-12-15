---
title: "从下载地址保留原始转义"
description: "下载地址里的百分号身负重任，先别急着解码。对象存储键里允许编码后的斜杠，读路径时需要知道分隔符是否原本就是斜杠。"
pubDate: 2026-03-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-03-17，本文首次发布于 2026-12-12。

对象存储键里允许编码后的斜杠，读路径时需要知道分隔符是否原本就是斜杠。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.net.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"https://a.invalid/x%2Fy","https://a.invalid/x/y","https://a.invalid/%20"}) {
            System.out.println(URI.create(s).getRawPath());
        }
    }
}
```

## 核对输出

```text
/x%2Fy
/x/y
/%20
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [将带尾零的整数精确还原](/zh/blog/java-workshop-decimal-exact/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

日志里同时保留原始形式和解释后的路径，更容易定位键不匹配。

## 思考

如果先解码再按斜杠切分，第一条路径会多出几个段？
