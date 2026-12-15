---
title: "Evaluating hours-from-dateTime on concrete sequences in Java"
description: "Same headcount. Can one type safely handle every result? Start with fn:hours-from-dateTime(xs:dateTime(\"1996-04-07T01:40:52\")). Saxon-HE 12.5 returns one item per query with these values in order — \"1\" → \"23\" → \"12\"."
pubDate: 2026-01-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "同样的条目数，能放心用同一个类型接吗？从 fn:hours-from-dateTime(xs:dateTime(\"1996-04-07T01:40:52\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"1\" → \"23\" → \"12\"。"
---

The first query is `fn:hours-from-dateTime(xs:dateTime("1996-04-07T01:40:52"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:hours-from-dateTime(xs:dateTime(\"1996-04-07T01:40:52\"))",
            "fn:hours-from-dateTime(xs:dateTime(\"2030-12-31T23:59:59\"))",
            "fn:hours-from-dateTime(xs:dateTime(\"1999-12-31T12:00:00\"))"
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
  xs:integer = [1]
items = 1
  xs:integer = [23]
items = 1
  xs:integer = [12]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/hours-from-dateTime.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/hours-from-dateTime.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating root on concrete sequences in Java](/blog/java-xquery-fn-root/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`fn:hours-from-dateTime(xs:dateTime("1996-04-07T01:40:52"))` yields `1` of type `xs:integer`. Every query here returns that type, with `12` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `fn:hours-from-dateTime(xs:dateTime("1996-04-07T01:40:52"))`, if you saved only the text of `1`, how would you recover `xs:integer` on readback? Which conversions would still be necessary if you kept the type?
