---
title: "看清表单编码中的加号和空格"
description: "加号到了表单里，有时会换装成空格。搜索表单同时能输入 C++ 和带空格的词组，服务端要在正确的层解码。"
pubDate: 2026-02-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-02-02，本文首次发布于 2026-12-12。

搜索表单同时能输入 C++ 和带空格的词组，服务端要在正确的层解码。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.net.*;
import java.nio.charset.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"C%2B%2B","red+tea","a%20b"}) {
            System.out.println(URLDecoder.decode(s,StandardCharsets.UTF_8));
        }
    }
}
```

## 核对输出

```text
C++
red tea
a b
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [读取超出有符号上限的 32 位 ID](/zh/blog/java-workshop-unsigned-id/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

这套规则属于表单编码，URL 路径段有自己的转义语义。

## 思考

表单原文里写一个加号和写 %2B，解码后分别得到什么？
