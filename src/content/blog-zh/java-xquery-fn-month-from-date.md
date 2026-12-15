---
title: "从日期中取月份：Java 查询实验 month-from-date"
description: "几轮点名人数没变，细看结果才有意思。从 fn:month-from-date(xs:date(\"2000-01-01+05:00\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"1\" → \"5\" → \"-1\"。"
pubDate: 2026-01-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:month-from-date(xs:date("2000-01-01+05:00"))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:month-from-date(xs:date(\"2000-01-01+05:00\"))",
            "fn:month-from-date(xs:date(\"1999-05-31-05:00\"))",
            "-fn:month-from-date(xs:date(\"1970-01-01Z\"))"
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
  xs:integer = [1]
items = 1
  xs:integer = [5]
items = 1
  xs:integer = [-1]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/month-from-date.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/month-from-date.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [用最近偶数处理中点：Java 查询实验 round-half-to-even](/zh/blog/java-xquery-fn-round-half-to-even/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

从 `fn:month-from-date(xs:date("2000-01-01+05:00"))` 得到的 `1` 属于 `xs:integer`。这组查询的每一次输出都是这个类型，最后一条的值为 `-1`。给 Java 字段选类型时，我会把这两条样例一起拿来试。

## 思考

只把 `fn:month-from-date(xs:date("2000-01-01+05:00"))` 的结果 `1` 按文本保存，读回时怎样恢复 `xs:integer`？如果你保留了原始类型，还需要哪些转换？
