---
title: "搜索词中的组合重音如何对齐"
description: "同一个咖啡店名有两种 Unicode 拼法，作为键保存前先比较规范化结果。"
pubDate: 2026-01-01
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

法语 café 的末尾可以是单个 é，也可以是 e 加一个组合重音。查不到同名条目时，先把两个字符串的码点分别打印出来。

## Java 17 · `java Demo.java`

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

**输出**

```text
true
true
false
```

## 搜到了，为什么高亮少涂一个重音

我用两个码点拼出带重音的 e，后面接一个感叹号。索引保存 NFC 形式，前端却在原文上画高亮。搜索正确和高亮正确，在这里是两张不同的验收单。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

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
