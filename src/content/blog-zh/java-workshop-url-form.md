---
title: "看清表单编码中的加号和空格"
description: "加号到了表单里，有时会换装成空格。搜索表单同时能输入 C++ 和带空格的词组，服务端要在正确的层解码。"
pubDate: 2026-02-02
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## 搜索 C++，两个加号去哪了

我在搜索框输入 `C++ & Java`。为定位丢字发生在哪一层，我让同一个值走一次表单编码和两次解码，再把空格替换成可见的下划线。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var utf8 = StandardCharsets.UTF_8;
String wire = URLEncoder.encode("C++ & Java", utf8);
String once = URLDecoder.decode(wire, utf8);
String twice = URLDecoder.decode(once, utf8);
System.out.println(wire);
System.out.println(once.replace(' ', '_'));
System.out.println(twice.replace(' ', '_'));
```

**新增输出**

```text
C%2B%2B+%26+Java
C++_&_Java
C___&_Java
```

线上传输时，两个字面加号各自变成 %2B，真正的空格占用加号。第一次解码已经还原搜索词。第二次又把还原的加号解释成空格，于是 C 后面整齐地排了三个空位。

还有个隐藏的分隔符。若先对整串参数解码再按 & 拆分，词里的连接符就会制造新参数。我的接口测试同时断言参数只有一个，值与输入逐字符相同。

## 资料与延伸阅读

- [Java SE 17 · URLDecoder](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/URLDecoder.html)
- [从下载地址保留原始转义](/zh/blog/java-workshop-uri-raw/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [读取超出有符号上限的 32 位 ID](/zh/blog/java-workshop-unsigned-id/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

这套规则属于表单编码，URL 路径段有自己的转义语义。

## 思考

表单原文里写一个加号和写 %2B，解码后分别得到什么？
