---
title: "Evaluating timezone-from-date on concrete sequences in Java"
description: "Start with empty(timezone-from-date(xs:date(\"2004-10-12\"))). Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:dayTimeDuration → xs:dayTimeDuration. A tie on count. Values and types get the tiebreaker."
pubDate: 2026-01-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 empty(timezone-from-date(xs:date(\"2004-10-12\"))) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:dayTimeDuration → xs:dayTimeDuration。数量打成平手，内容和类型还得加赛。"
---

The first query is `empty(timezone-from-date(xs:date("2004-10-12")))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "empty(timezone-from-date(xs:date(\"2004-10-12\")))",
            "fn:timezone-from-date(xs:date(\"2000-06-12Z\"))",
            "fn:timezone-from-date(xs:date(\"1999-05-31-05:00\"))"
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
  xs:dayTimeDuration = [PT0S]
items = 1
  xs:dayTimeDuration = [-PT5H]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/timezone-from-date.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/timezone-from-date.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating year-from-dateTime on concrete sequences in Java](/blog/java-xquery-fn-year-from-datetime/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`empty(timezone-from-date(xs:date("2004-10-12")))` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:dayTimeDuration`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:dayTimeDuration` returned by `fn:timezone-from-date(xs:date("2000-06-12Z"))`?
