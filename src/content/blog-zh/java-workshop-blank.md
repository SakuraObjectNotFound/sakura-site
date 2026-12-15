---
title: "表单怎样处理不换行空格"
description: "看起来都是空格，有一位坚决不肯换行。粘贴的空格会改变必填字段的结果，先用三个肉眼相似的字符串测一次。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## 光标走了一格，姓名栏还是空的

网页把一串不换行空格粘进必填栏时，红色提示消失了。我会先把第一个码点写成十六进制，再决定哪些空格在这个字段里可以单独算作内容。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (String s : new String[]{"\u00a0", "\u2003", "\u200b", "A\u00a0B"}) {
    boolean empty = s.codePoints().allMatch(c ->
        Character.isWhitespace(c) || Character.isSpaceChar(c));
    System.out.printf("U+%04X %b %b%n", s.codePointAt(0), s.isBlank(), empty);
}
```

**新增输出**

```text
U+00A0 false true
U+2003 true true
U+200B false false
U+0041 false false
```

第二列取 Java 的空白定义。第三列额外接受 Unicode 空格类别，因此第一行翻转了。零宽空格仍然没有通过这两个谓词，视觉上看不到的字符未必归入空格类别。最后一行开头有 A，整串自然有内容。

我把“整栏只有间隔符”与“姓名内部允许间隔符”分开验收。若产品还要拦截单独的零宽空格，就给这个码点补一条明确规则，切忌顺手删除所有格式字符。

## 资料与延伸阅读

- [Java SE 17 · String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- [搜索词中的组合重音如何对齐](/zh/blog/java-workshop-nfc/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [看清表单编码中的加号和空格](/zh/blog/java-workshop-url-form/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

若产品将不换行空格也视为空白，应在前后端复用同一组样本。

## 思考

从网页复制来的一串不换行空格能通过必填检查吗？如果要拦下它，校验规则需要包含哪类字符？
