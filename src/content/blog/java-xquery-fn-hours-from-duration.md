---
title: "Evaluating hours-from-duration on concrete sequences in Java"
description: "Start with fn:hours-from-duration(xs:yearMonthDuration('P1Y')). Saxon-HE 12.5 returns one item per query with these values in order — \"0\" → \"3\" → \"10\". Same number of seats filled. Check the names each round."
pubDate: 2026-11-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 fn:hours-from-duration(xs:yearMonthDuration('P1Y')) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"0\" → \"3\" → \"10\"。座位都坐满了，看看每轮坐的是谁。"
---

The first query is `fn:hours-from-duration(xs:yearMonthDuration('P1Y'))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:hours-from-duration(xs:yearMonthDuration('P1Y'))",
            "fn:hours-from-duration(xs:dayTimeDuration(\"PT123H\"))",
            "fn:hours-from-duration(xs:duration(\"P1Y2M3DT10H30M\"))"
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
  xs:integer = [3]
items = 1
  xs:integer = [10]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/hours-from-duration.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/hours-from-duration.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating normalize-space on concrete sequences in Java](/blog/java-xquery-fn-normalize-space/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`fn:hours-from-duration(xs:yearMonthDuration('P1Y'))` yields `0` of type `xs:integer`. Every query here returns that type, with `10` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `fn:hours-from-duration(xs:yearMonthDuration('P1Y'))`, if you saved only the text of `0`, how would you recover `xs:integer` on readback? Which conversions would still be necessary if you kept the type?
