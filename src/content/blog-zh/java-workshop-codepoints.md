---
title: "Java 怎样统计补充平面字符"
description: "一个表情算几个字符？先问问 Java 拿的哪把尺。昵称里的茶杯会占用两个 UTF-16 单元，校验时需要先选定长度单位。"
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-12-08，本文首次发布于 2026-12-12。

昵称里的茶杯会占用两个 UTF-16 单元，校验时需要先选定长度单位。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"茶","🍵","A🍵"}) {
            System.out.println(s.codePointCount(0,s.length()));
        }
    }
}
```

## 核对输出

```text
1
1
2
```

## 一个表情要占几个退格键

我把咖啡、带重音的字母和一个带肤色的手势放进搜索框。截取首字符做头像时，按一个码点切，最后两项都会丢东西。用同一批输入可以把三种长度一次量清。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var cluster = java.util.regex.Pattern.compile("\\X");
for (String s : new String[]{"🍵", "e\u0301", "👍🏽", "ab"}) {
    int points = s.codePointCount(0, s.length());
    long groups = cluster.matcher(s).results().count();
    System.out.println(s.length() + " " + points + " " + groups);
}
```

**新增输出**

```text
2 1 1
2 2 1
4 2 1
2 2 2
```

第一列数 UTF-16 单元，第二列数码点，第三列按扩展字素簇匹配。第二行的重音依附在字母上，第三行给手势附加肤色。两行的码点数都等于二，显示单位却各有一个。末行的两个普通字母提供了对照。

我会用第一个匹配的结束位置截头像，再按编码后的字节数检查上传限制。字素边界适合做这项交互约定，屏幕像素宽度仍得由选定字体实际排版。

## 资料与延伸阅读

- [Java SE 17 · String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- [按 Unicode 码点截短工具摘要](/zh/blog/java-tool-truncate/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [金额作为 Map 键时的尾零](/zh/blog/java-workshop-money-key/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

一个码点仍可能只是组合字形的一部分；界面的视觉长度要单独处理。

## 思考

把字母 e 和组合重音拼起来，人眼看见几个字符，程序又数到几个码点？
