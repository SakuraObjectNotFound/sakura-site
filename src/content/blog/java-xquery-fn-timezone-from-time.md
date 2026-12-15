---
title: "Evaluating timezone-from-time on concrete sequences in Java"
description: "Start with fn:timezone-from-time(xs:time(\"23:20:59-00:00\")). Saxon-HE 12.5 returns one item per query with these types in order — xs:dayTimeDuration → xs:dayTimeDuration → xs:boolean. Same headcount. Can one type safely handle every result?"
pubDate: 2026-10-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 fn:timezone-from-time(xs:time(\"23:20:59-00:00\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:dayTimeDuration → xs:dayTimeDuration → xs:boolean。同样的条目数，能放心用同一个类型接吗？"
---

The first query is `fn:timezone-from-time(xs:time("23:20:59-00:00"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:timezone-from-time(xs:time(\"23:20:59-00:00\"))",
            "fn:timezone-from-time(xs:time(\"13:20:00-05:00\"))",
            "empty(timezone-from-time(xs:time(\"23:43:12.765\")))"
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
  xs:dayTimeDuration = [PT0S]
items = 1
  xs:dayTimeDuration = [-PT5H]
items = 1
  xs:boolean = [true]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/timezone-from-time.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/timezone-from-time.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating not on concrete sequences in Java](/blog/java-xquery-fn-not/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`fn:timezone-from-time(xs:time("23:20:59-00:00"))` and query 3 each yield one item, yet the type changes from `xs:dayTimeDuration` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:dayTimeDuration`, how should it handle the `xs:boolean` returned by `empty(timezone-from-time(xs:time("23:43:12.765")))`?
