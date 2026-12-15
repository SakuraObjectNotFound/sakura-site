---
title: "Evaluating year-from-dateTime on concrete sequences in Java"
description: "Same number of seats filled. Check the names each round. Start with fn:year-from-dateTime(xs:dateTime(\"1999-12-31T19:20:00\")). Saxon-HE 12.5 returns one item per query with these values in order — \"1999\" → \"1996\" → \"1970\"."
pubDate: 2026-01-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "座位都坐满了，看看每轮坐的是谁。从 fn:year-from-dateTime(xs:dateTime(\"1999-12-31T19:20:00\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"1999\" → \"1996\" → \"1970\"。"
---

The first query is `fn:year-from-dateTime(xs:dateTime("1999-12-31T19:20:00"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:year-from-dateTime(xs:dateTime(\"1999-12-31T19:20:00\"))",
            "fn:year-from-dateTime(xs:dateTime(\"1996-04-07T01:40:52Z\"))",
            "fn:year-from-dateTime(xs:dateTime(\"1970-01-01T00:00:00Z\"))"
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
  xs:integer = [1999]
items = 1
  xs:integer = [1996]
items = 1
  xs:integer = [1970]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/year-from-dateTime.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/year-from-dateTime.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`fn:year-from-dateTime(xs:dateTime("1999-12-31T19:20:00"))` yields `1999` of type `xs:integer`. Every query here returns that type, with `1970` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `fn:year-from-dateTime(xs:dateTime("1999-12-31T19:20:00"))`, if you saved only the text of `1999`, how would you recover `xs:integer` on readback? Which conversions would still be necessary if you kept the type?
