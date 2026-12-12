---
title: "Evaluating dateTimeStamp on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine dateTimeStamp. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-04-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 在 Java 中转换带时区的时间戳。本例并排记录每次查询返回的条目数量和内容，跟踪 dateTimeStamp 在不同输入上的结果。"
---

The first query is `xs:dateTimeStamp(xs:date("2011-07-28+01:00"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:dateTimeStamp(xs:date(\"2011-07-28+01:00\"))",
            "exists(fn:timezone-from-dateTime(xs:dateTimeStamp(\"2011-07-28T12:34:56-08:00\")))"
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

## Compare cardinality and order

```text
items = 1
  xs:dateTimeStamp = [2011-07-28T00:00:00+01:00]
items = 1
  xs:boolean = [true]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · xs/dateTimeStamp.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/xs/dateTimeStamp.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating float on concrete sequences in Java](/blog/java-xquery-xs-float/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`xs:dateTimeStamp(xs:date("2011-07-28+01:00"))` and query 2 each yield one item, yet the type changes from `xs:dateTimeStamp` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:dateTimeStamp`, how should it handle the `xs:boolean` returned by `exists(fn:timezone-from-dateTime(xs:dateTimeStamp("2011-07-28T12:34:56-08:00")))`?
