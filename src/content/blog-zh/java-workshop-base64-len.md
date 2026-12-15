---
title: "计算带填充 Base64 的字段宽度"
description: "末尾那两个等号也要坐车，字段宽度留够了吗？固定宽度导出字段存入 Base64 前要考虑三字节分组和填充。"
pubDate: 2026-07-14
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-07-14，本文首次发布于 2026-12-12。

固定宽度导出字段存入 Base64 前要考虑三字节分组和填充。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;
import java.nio.charset.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"A","ABC","ABCD"}) {
            System.out.println(Base64.getEncoder().encodeToString(s.getBytes(StandardCharsets.UTF_8)).length());
        }
    }
}
```

## 核对输出

```text
4
4
8
```

## 明明只多了一个字，为什么多占四格

导出器给头像摘要留了 8 个 ASCII 字符。测试用的 `ABCDEF` 正好能放下，换成三个汉字就溢出了。我会把字节数、编码和反推长度并排打印，先排除“字符数就是字节数”的误会。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (String s : new String[]{"A", "AB", "ABC", "ABCDEF", "一二三"}) {
    byte[] raw = s.getBytes(StandardCharsets.UTF_8);
    String b = Base64.getEncoder().encodeToString(raw);
    int pad = b.endsWith("==") ? 2 : b.endsWith("=") ? 1 : 0;
    System.out.println(raw.length + " " + b + " " + (b.length()/4*3-pad));
}
```

**新增输出**

```text
1 QQ== 1
2 QUI= 2
3 QUJD 3
6 QUJDREVG 6
9 5LiA5LqM5LiJ 9
```

每四格代表至多三个字节，末组缺几个字节就补几个等号。8 格只能容纳两组，原文上限是 6 字节。三个汉字在这里恰好各占 3 字节，需要第三组。反推公式要求输入已经过校验，拿脏字符串数等号可不能证明编码有效。

导出前我会测 5、6、7 字节，预期宽度为 8、8、12。若还要拼接前缀，先从字段宽度扣掉它，再把剩余格数向下取整到四的倍数。

## 资料与延伸阅读

- [Java SE 17 · Base64](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Base64.html)
- [Java 怎样统计补充平面字符](/zh/blog/java-workshop-codepoints/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [环形缓冲区向后移动一格](/zh/blog/java-workshop-floor-slot/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

如果协议去掉填充或插入换行，长度合同要随之调整。

## 思考

一字节和两字节都能编码成四个字符。只看末尾的等号，怎样推回原来的字节数？
