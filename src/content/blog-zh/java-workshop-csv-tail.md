---
title: "保留导入行末尾的空列"
description: "最后一列什么也没填，可它也占一个名额。设备导出行有固定三列，最后一列空值也要占位。本例约定字段中没有逗号或引号。"
pubDate: 2026-05-02
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-05-02，本文首次发布于 2026-12-12。

设备导出行有固定三列，最后一列空值也要占位。本例约定字段中没有逗号或引号。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"a,b,","a,,",",,"}) {
            System.out.println(s.split(",",-1).length);
        }
    }
}
```

## 核对输出

```text
3
3
3
```

## 两列半的文件该补空还是退回

导入约定里三列依次是编号、昵称和备注。空备注表示清除原值，旧版本只有两列，沿用原备注。如果读入时立刻给短行补空，升级当天就可能把老客户的备注一起擦掉。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (String row : new String[]{"7,A", "7,A,", "7,,ok", "7,\"A,B\",ok"}) {
    String[] c = row.split(",", -1);
    String op = switch (c.length) {
        case 2 -> "keep";
        case 3 -> c[2].isEmpty() ? "clear" : "replace";
        default -> "review";
    };
    System.out.println(c.length + " " + op);
}
```

**新增输出**

```text
2 keep
3 clear
3 replace
4 review
```

前两行只差一个逗号，操作却相反。第三行的空昵称仍要占一格，否则备注会被当作昵称。末行带引号的逗号是刻意送来的反例，简单切分把它当成了第四列。

我只在明确禁止字段内逗号的格式里用这段代码。若输入允许引号、转义或跨行备注，先让符合文件约定的 CSV 解析器还原一整条记录，再决定保留、清除还是替换。

## 资料与延伸阅读

- [Java SE 17 · String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [多行备注末尾有几个空行](/zh/blog/java-workshop-lines/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

负数限制可以保留行尾空列，含引号的 CSV 需要识别引号的解析器。

## 思考

第三行只有两个逗号，为什么仍需保留三列？把最后一列映射到数据库时，空串与缺失字段该怎样处理？
