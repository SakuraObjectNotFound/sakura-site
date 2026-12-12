---
title: "从日期中取日号：Java 查询实验 day-from-date"
description: "在 Java 17 中用 Saxon-HE 12.5 从日期中取日号。本例并排记录每次查询返回的条目数量和内容，跟踪 day-from-date 在不同输入上的结果。"
pubDate: 2026-06-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:day-from-date(xs:date("2000-01-01+05:00"))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:day-from-date(xs:date(\"2000-01-01+05:00\"))",
            "fn:day-from-date(xs:date(\"1999-05-31-05:00\"))",
            "day-from-date(xs:date(\"2000-02-03\")) eq 3"
        };
        for (String query : queries) {
            var result = compiler.compile(query).load().evaluate();
            System.out.println("items = " + result.size());
            for (var item : result) {
                System.out.println("  value = [" + item.getStringValue() + "]");
            }
        }
    }
}
```

## 对照结果的条目与顺序

```text
items = 1
  value = [1]
items = 1
  value = [31]
items = 1
  value = [true]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/day-from-date.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/day-from-date.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [按码点比较字符串：Java 查询实验 codepoint-equal](/zh/blog/java-xquery-fn-codepoint-equal/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
第一组返回 `["1"]`，第二组是 `["31"]`。我会把这两种结果分别送到 Java 调用方，检查它是否在取首项、连接文本或计数时改变了原有含义。

## 思考
第一个结果打印为 `1`。如果调用方只比较文本，同样拼写的 `xs:string` 会通过检查吗？怎样用 `instance of` 核对原始类型？
