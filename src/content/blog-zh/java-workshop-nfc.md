---
title: "搜索词中的组合重音如何对齐"
description: "重音符号有时自己占个座，搜索框能认出老朋友吗？同一个咖啡店名有两种 Unicode 拼法，作为键保存前先比较规范化结果。"
pubDate: 2026-01-01
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-01-01，本文首次发布于 2026-12-12。

同一个咖啡店名有两种 Unicode 拼法，作为键保存前先比较规范化结果。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.text.Normalizer;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"é","e\u0301","e"}) {
            System.out.println(Normalizer.normalize(s,Normalizer.Form.NFC).equals("é"));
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

## 搜到了，为什么高亮少涂一个重音

我用两个码点拼出带重音的 e，后面接一个感叹号。索引保存 NFC 形式，前端却在原文上画高亮。搜索正确和高亮正确，在这里是两张不同的验收单。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
String raw = "e\u0301!";
String key = Normalizer.normalize(raw, Normalizer.Form.NFC);
System.out.println(raw.indexOf('!') + " " + key.indexOf('!'));
System.out.println((int) raw.charAt(key.indexOf('!')));
System.out.println(key.startsWith("e") + " " + key.startsWith("é"));
```

**新增输出**

```text
2 1
769
false true
```

索引中的感叹号在位置 1，把这个位置照搬回原文，读到的却是十进制 769，也就是附加重音 U+0301。第三行还说明，合成后的 é 仍保留重音，只做规范化不会顺便实现忽略重音的搜索。

短标题可以在同一份规范化文本里查找和展示。必须逐字保留原稿时，我会给索引片段附上原文区间，并用一组重音前后都有命中的句子验收。

## 资料与延伸阅读

- [Java SE 17 · Normalizer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/text/Normalizer.html)
- [Java 怎样统计补充平面字符](/zh/blog/java-workshop-codepoints/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

规范化适合收拢等价拼法，清除重音则是另一个搜索产品决策。

## 思考

带重音的字母和去掉重音的字母是否应命中同一条搜索结果？只做 NFC 能实现这个要求吗？
