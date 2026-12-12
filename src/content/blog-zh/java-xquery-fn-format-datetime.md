---
title: "格式化日期时间：Java 查询实验 format-dateTime"
description: "在 Java 17 中用 Saxon-HE 12.5 格式化日期时间。本例并排记录每次查询返回的条目数量和内容，跟踪 format-dateTime 在不同输入上的结果。"
pubDate: 2026-11-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `format-dateTime(xs:dateTime('2015-02-15T12:00:00Z'), '[D] [MNn] [Y0001] @ [H01]:[m01] [Z]', 'en', (), 'Europe/Paris')`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "format-dateTime(xs:dateTime('2015-02-15T12:00:00Z'), '[D] [MNn] [Y0001] @ [H01]:[m01] [Z]', 'en', (), 'Europe/Paris')",
            "format-dateTime(xs:dateTime('2015-08-15T12:00:00Z'), '[D] [MNn] [Y0001] @ [H01]:[m01] [Z]', 'en', (), 'Europe/Paris')",
            "format-dateTime(xs:dateTime('2015-08-15T12:00:00Z'), '[D] [MNn] [Y0001] @ [H01]:[m01] [ZN]', 'en', (), 'Europe/Paris')"
        };
        for (String query : queries) {
            var result = compiler.compile(query).load().evaluate();
            System.out.println("items = " + result.size());
            for (var item : result) {
                var type = item instanceof net.sf.saxon.s9api.XdmAtomicValue atom
                        ? "xs:" + atom.getTypeName().getLocalName()
                        : item.getClass().getSimpleName();
                System.out.println("  " + type + " = [" + item.getStringValue() + "]");
            }
        }
    }
}
```

## 对照结果的条目与顺序

```text
items = 1
  xs:string = [15 February 2015 @ 13:00 +01:00]
items = 1
  xs:string = [15 August 2015 @ 14:00 +02:00]
items = 1
  xs:string = [15 August 2015 @ 14:00 CEST]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/format-dateTime.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/format-dateTime.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [将查询结果序列化：Java 查询实验 serialize](/zh/blog/java-xquery-fn-serialize/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

`format-dateTime(xs:dateTime('2015-02-15T12:00:00Z'), '[D] [MNn] [Y0001] @ [H01]:[m01] [Z]', 'en', (), 'Europe/Paris')` 给出一个字符串。把结果 `15 February 2015 @ 13:00 +01:00` 按 Unicode 码点逐个数，一共有 31 个。记录时我会把字符数和 `items = 1` 分开，免得把字符串长度当作序列长度。

## 思考

对第一项 `15 February 2015 @ 13:00 +01:00` 分别做 `string-length` 和 `count`，结果会一样吗？把它替换成空字符串再算一次呢？
