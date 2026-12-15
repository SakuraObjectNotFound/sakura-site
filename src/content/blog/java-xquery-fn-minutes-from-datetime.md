---
title: "Evaluating minutes-from-dateTime on concrete sequences in Java"
description: "A draw in the counting contest. Keep an eye on the type column. Start with fn:count(fn:minutes-from-dateTime(())). Saxon-HE 12.5 returns one item per query with these values in order — \"0\" → \"59\" → \"40\"."
pubDate: 2026-09-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "计数这场比赛平局，别漏看类型栏。从 fn:count(fn:minutes-from-dateTime(())) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"0\" → \"59\" → \"40\"。"
---

The first query is `fn:count(fn:minutes-from-dateTime(()))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:count(fn:minutes-from-dateTime(()))",
            "fn:minutes-from-dateTime(xs:dateTime(\"2030-12-31T23:59:59Z\"))",
            "fn:minutes-from-dateTime(xs:dateTime(\"1996-04-07T01:40:52Z\"))"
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
  xs:integer = [59]
items = 1
  xs:integer = [40]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/minutes-from-dateTime.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/minutes-from-dateTime.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating months-from-duration on concrete sequences in Java](/blog/java-xquery-fn-months-from-duration/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`fn:count(fn:minutes-from-dateTime(()))` yields `0` of type `xs:integer`. Every query here returns that type, with `40` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `fn:count(fn:minutes-from-dateTime(()))`, if you saved only the text of `0`, how would you recover `xs:integer` on readback? Which conversions would still be necessary if you kept the type?
