---
title: "Evaluating day-from-date on concrete sequences in Java"
description: "The counts finish level. Bring on the values. Start with fn:day-from-date(xs:date(\"2000-01-01+05:00\")). Saxon-HE 12.5 returns one item per query with these types in order — xs:integer → xs:integer → xs:boolean."
pubDate: 2026-06-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "数量这一关没分出胜负。让返回值上台。从 fn:day-from-date(xs:date(\"2000-01-01+05:00\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:integer → xs:boolean。"
---

The first query is `fn:day-from-date(xs:date("2000-01-01+05:00"))`.

## Run the queries on the JVM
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
  xs:integer = [31]
items = 1
  xs:boolean = [true]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/day-from-date.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/day-from-date.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating codepoint-equal on concrete sequences in Java](/blog/java-xquery-fn-codepoint-equal/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`fn:day-from-date(xs:date("2000-01-01+05:00"))` and query 3 each yield one item, yet the type changes from `xs:integer` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:integer`, how should it handle the `xs:boolean` returned by `day-from-date(xs:date("2000-02-03")) eq 3`?
