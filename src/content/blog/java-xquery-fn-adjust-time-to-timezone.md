---
title: "Evaluating adjust-time-to-timezone on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine adjust-time-to-timezone. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 调整时刻的时区。本例并排记录每次查询返回的条目数量和内容，跟踪 adjust-time-to-timezone 在不同输入上的结果。"
---

The first query is `fn:count(fn:adjust-time-to-timezone((),()))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:count(fn:adjust-time-to-timezone((),()))",
            "fn:adjust-time-to-timezone(xs:time(\"10:00:00-05:00\"),())",
            "empty(adjust-time-to-timezone((), ()))"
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
  xs:integer = [0]
items = 1
  xs:time = [10:00:00]
items = 1
  xs:boolean = [true]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/adjust-time-to-timezone.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/adjust-time-to-timezone.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating string-length on concrete sequences in Java](/blog/java-xquery-fn-string-length/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`fn:count(fn:adjust-time-to-timezone((),()))` and query 2 each yield one item, yet the type changes from `xs:integer` to `xs:time`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:integer`, how should it handle the `xs:time` returned by `fn:adjust-time-to-timezone(xs:time("10:00:00-05:00"),())`?
