---
title: "Evaluating minutes-from-time on concrete sequences in Java"
description: "Don’t clock out after roll call. Read the name tags too. Start with minutes-from-time(xs:time(\"23:11:12.43\")) eq 11. Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:integer → xs:integer."
pubDate: 2026-08-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "数完条目先别下班，再翻翻每一项的名牌。从 minutes-from-time(xs:time(\"23:11:12.43\")) eq 11 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:integer → xs:integer。"
---

The first query is `minutes-from-time(xs:time("23:11:12.43")) eq 11`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "minutes-from-time(xs:time(\"23:11:12.43\")) eq 11",
            "fn:abs(fn:minutes-from-time(xs:time(\"23:20:00Z\")))",
            "+fn:minutes-from-time(xs:time(\"10:00:00Z\"))"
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
  xs:integer = [20]
items = 1
  xs:integer = [0]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/minutes-from-time.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/minutes-from-time.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating month-from-dateTime on concrete sequences in Java](/blog/java-xquery-fn-month-from-datetime/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`minutes-from-time(xs:time("23:11:12.43")) eq 11` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:integer` returned by `fn:abs(fn:minutes-from-time(xs:time("23:20:00Z")))`?
