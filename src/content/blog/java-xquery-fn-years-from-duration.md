---
title: "Evaluating years-from-duration on concrete sequences in Java"
description: "Start with fn:years-from-duration(xs:dayTimeDuration('P1D')). Saxon-HE 12.5 returns one item per query with these values in order — \"0\" → \"1\" → \"-1\". A tie on count. Values and types get the tiebreaker."
pubDate: 2026-01-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 fn:years-from-duration(xs:dayTimeDuration('P1D')) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"0\" → \"1\" → \"-1\"。数量打成平手，内容和类型还得加赛。"
---

The first query is `fn:years-from-duration(xs:dayTimeDuration('P1D'))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:years-from-duration(xs:dayTimeDuration('P1D'))",
            "fn:years-from-duration(xs:duration(\"P1Y2M3DT10H30M\"))",
            "fn:years-from-duration(xs:yearMonthDuration(\"-P15M\"))"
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
  xs:integer = [1]
items = 1
  xs:integer = [-1]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/years-from-duration.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/years-from-duration.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating timezone-from-date on concrete sequences in Java](/blog/java-xquery-fn-timezone-from-date/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`fn:years-from-duration(xs:dayTimeDuration('P1D'))` yields `0` of type `xs:integer`. Every query here returns that type, with `-1` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `fn:years-from-duration(xs:dayTimeDuration('P1D'))`, if you saved only the text of `0`, how would you recover `xs:integer` on readback? Which conversions would still be necessary if you kept the type?
