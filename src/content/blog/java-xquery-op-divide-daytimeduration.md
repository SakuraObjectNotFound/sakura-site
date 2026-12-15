---
title: "Evaluating divide-dayTimeDuration on concrete sequences in Java"
description: "Same number of seats filled. Check the names each round. Start with (xs:dayTimeDuration(\"P10DT01H01M\") div -2.0). Saxon-HE 12.5 returns one item per query with these types in order — xs:dayTimeDuration → xs:string → xs:dayTimeDuration."
pubDate: 2026-07-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "座位都坐满了，看看每轮坐的是谁。从 (xs:dayTimeDuration(\"P10DT01H01M\") div -2.0) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:dayTimeDuration → xs:string → xs:dayTimeDuration。"
---

The first query is `(xs:dayTimeDuration("P10DT01H01M") div -2.0)`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(xs:dayTimeDuration(\"P10DT01H01M\") div -2.0)",
            "fn:string(xs:dayTimeDuration(\"P03DT04H08M\") div 2.0)",
            "xs:dayTimeDuration(\"P0DT0H0M0S\") div xs:double(\"0.1\")"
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
  xs:dayTimeDuration = [-P5DT30M30S]
items = 1
  xs:string = [P1DT14H4M]
items = 1
  xs:dayTimeDuration = [PT0S]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/divide-dayTimeDuration.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/divide-dayTimeDuration.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating node-after on concrete sequences in Java](/blog/java-xquery-op-node-after/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`(xs:dayTimeDuration("P10DT01H01M") div -2.0)` and query 2 each yield one item, yet the type changes from `xs:dayTimeDuration` to `xs:string`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:dayTimeDuration`, how should it handle the `xs:string` returned by `fn:string(xs:dayTimeDuration("P03DT04H08M") div 2.0)`?
