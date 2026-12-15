---
title: "用固定地区生成协议键"
description: "同一段协议键，换个地区设置竟然有了乡音。请求头适配器要在两台地区设置不同的机器上生成相同的 ASCII 键。"
pubDate: 2026-04-20
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## 同一批索引，在两台机器上各写一次

索引器写入商品键，查询服务再用相同的字母查找。我不改机器设置，在一次进程里显式传入两种地区。这样能把默认环境的影响从数据库问题里剥离出来。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var tr = Locale.forLanguageTag("tr");
String input = "INVOICE";
String fixed = input.toLowerCase(Locale.ROOT);
String local = input.toLowerCase(tr);
System.out.println(fixed.equals(local));
System.out.printf("U+%04X U+%04X%n", fixed.codePointAt(0), local.codePointAt(0));
System.out.println(local.toLowerCase(Locale.ROOT).equals(fixed));
```

**新增输出**

```text
false
U+0069 U+0131
false
```

土耳其语里的大写 I 在这里对应不带点的小写字母。第三行是我最在意的一行，已经转成小写的旧键再走一次根地区转换，丢掉的差别没有回来。只修查询服务会留下难以命中的旧数据。

我会保留原始标识，从原值重建协议键，切换前列出新键冲突。界面里展示给用户的名字仍按相应语言排版，索引的规矩别顺手带到称呼上。

## 资料与延伸阅读

- [Java SE 17 · Locale](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Locale.html)
- [搜索词中的组合重音如何对齐](/zh/blog/java-workshop-nfc/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [年末订单怎样落到 ISO 周年](/zh/blog/java-workshop-iso-week/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

固定地区仅决定大小写规则，用户名等语言文本还要保留展示形式。

## 思考

客户把系统地区改为土耳其后，协议里的 ID 应继续写成哪个键？显示给用户的文字呢？
