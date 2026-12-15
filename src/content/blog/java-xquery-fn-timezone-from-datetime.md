---
title: "Evaluating timezone-from-dateTime on concrete sequences in Java"
description: "A draw in the counting contest. Keep an eye on the type column. Start with fn:count(fn:timezone-from-dateTime(())). Saxon-HE 12.5 returns one item per query with these types in order — xs:integer → xs:boolean → xs:dayTimeDuration."
pubDate: 2026-11-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "计数这场比赛平局，别漏看类型栏。从 fn:count(fn:timezone-from-dateTime(())) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:boolean → xs:dayTimeDuration。"
---

The first query is `fn:count(fn:timezone-from-dateTime(()))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:count(fn:timezone-from-dateTime(()))",
            "empty(timezone-from-dateTime(()))",
            "fn:timezone-from-dateTime(xs:dateTime(\"2000-06-12T13:20:00Z\"))"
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
  xs:boolean = [true]
items = 1
  xs:dayTimeDuration = [PT0S]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/timezone-from-dateTime.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/timezone-from-dateTime.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating last on concrete sequences in Java](/blog/java-xquery-fn-last/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`fn:count(fn:timezone-from-dateTime(()))` and query 2 each yield one item, yet the type changes from `xs:integer` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:integer`, how should it handle the `xs:boolean` returned by `empty(timezone-from-dateTime(()))`?
