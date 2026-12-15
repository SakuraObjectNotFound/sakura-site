---
title: "Evaluating hours-from-time on concrete sequences in Java"
description: "Start with hours-from-time(xs:time(\"23:11:12.43\")) eq 23. Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:integer → xs:integer. The counts agree. Do the values and types get along too?"
pubDate: 2026-03-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 hours-from-time(xs:time(\"23:11:12.43\")) eq 23 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:integer → xs:integer。条目数很有默契，值和类型也这么整齐吗？"
---

The first query is `hours-from-time(xs:time("23:11:12.43")) eq 23`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "hours-from-time(xs:time(\"23:11:12.43\")) eq 23",
            "fn:hours-from-time(xs:time(\"01:23:00+05:00\"))",
            "-fn:hours-from-time(xs:time(\"10:00:00Z\"))"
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
  xs:boolean = [true]
items = 1
  xs:integer = [1]
items = 1
  xs:integer = [-10]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/hours-from-time.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/hours-from-time.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating distinct-values on concrete sequences in Java](/blog/java-xquery-fn-distinct-values/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

`hours-from-time(xs:time("23:11:12.43")) eq 23` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:integer` returned by `fn:hours-from-time(xs:time("01:23:00+05:00"))`?
