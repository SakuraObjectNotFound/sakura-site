---
title: "Evaluating month-from-date on concrete sequences in Java"
description: "Attendance stays steady. Look closer at who showed up. Start with fn:month-from-date(xs:date(\"2000-01-01+05:00\")). Saxon-HE 12.5 returns one item per query with these values in order — \"1\" → \"5\" → \"-1\"."
pubDate: 2026-01-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "几轮点名人数没变，细看结果才有意思。从 fn:month-from-date(xs:date(\"2000-01-01+05:00\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"1\" → \"5\" → \"-1\"。"
---

The first query is `fn:month-from-date(xs:date("2000-01-01+05:00"))`.

## Run the queries on the JVM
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

## Compare cardinality and order

```text
items = 1
  xs:integer = [1]
items = 1
  xs:integer = [5]
items = 1
  xs:integer = [-1]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/month-from-date.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/month-from-date.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating round-half-to-even on concrete sequences in Java](/blog/java-xquery-fn-round-half-to-even/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`fn:month-from-date(xs:date("2000-01-01+05:00"))` yields `1` of type `xs:integer`. Every query here returns that type, with `-1` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `fn:month-from-date(xs:date("2000-01-01+05:00"))`, if you saved only the text of `1`, how would you recover `xs:integer` on readback? Which conversions would still be necessary if you kept the type?
