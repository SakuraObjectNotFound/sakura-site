---
title: "Evaluating add-dayTimeDurations on concrete sequences in Java"
description: "Same number of seats filled. Check the names each round. Start with xs:dayTimeDuration(\"P2DT12H5M\") + xs:dayTimeDuration(\"P5DT12H\"). Saxon-HE 12.5 returns one item per query with these values in order — \"P8DT5M\" → \"PT0S\" → \"P15DT11H59M59S\"."
pubDate: 2026-02-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "座位都坐满了，看看每轮坐的是谁。从 xs:dayTimeDuration(\"P2DT12H5M\") + xs:dayTimeDuration(\"P5DT12H\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"P8DT5M\" → \"PT0S\" → \"P15DT11H59M59S\"。"
---

The first query is `xs:dayTimeDuration("P2DT12H5M") + xs:dayTimeDuration("P5DT12H")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:dayTimeDuration(\"P2DT12H5M\") + xs:dayTimeDuration(\"P5DT12H\")",
            "xs:dayTimeDuration(\"P0DT0H0M0S\") + xs:dayTimeDuration(\"P0DT0H0M0S\")",
            "xs:dayTimeDuration(\"P0DT0H0M0S\") + xs:dayTimeDuration(\"P15DT11H59M59S\")"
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
  xs:dayTimeDuration = [P8DT5M]
items = 1
  xs:dayTimeDuration = [PT0S]
items = 1
  xs:dayTimeDuration = [P15DT11H59M59S]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/add-dayTimeDurations.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/add-dayTimeDurations.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating hexBinary-equal on concrete sequences in Java](/blog/java-xquery-op-hexbinary-equal/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`xs:dayTimeDuration("P2DT12H5M") + xs:dayTimeDuration("P5DT12H")` yields `P8DT5M` of type `xs:dayTimeDuration`. Every query here returns that type, with `P15DT11H59M59S` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `xs:dayTimeDuration("P2DT12H5M") + xs:dayTimeDuration("P5DT12H")`, if you saved only the text of `P8DT5M`, how would you recover `xs:dayTimeDuration` on readback? Which conversions would still be necessary if you kept the type?
