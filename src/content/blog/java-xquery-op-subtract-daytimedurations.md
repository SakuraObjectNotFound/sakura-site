---
title: "Evaluating subtract-dayTimeDurations on concrete sequences in Java"
description: "Start with xs:dayTimeDuration(\"P2DT12H\") - xs:dayTimeDuration(\"P1DT10H30M\"). Saxon-HE 12.5 returns one item per query with these values in order — \"P1DT1H30M\" → \"PT0S\" → \"-P1DT1H1M\". The counter has one answer. Give the results a harder question."
pubDate: 2026-03-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 xs:dayTimeDuration(\"P2DT12H\") - xs:dayTimeDuration(\"P1DT10H30M\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"P1DT1H30M\" → \"PT0S\" → \"-P1DT1H1M\"。计数器给了同一个答案，换个问题考考它。"
---

The first query is `xs:dayTimeDuration("P2DT12H") - xs:dayTimeDuration("P1DT10H30M")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:dayTimeDuration(\"P2DT12H\") - xs:dayTimeDuration(\"P1DT10H30M\")",
            "xs:dayTimeDuration(\"P0DT0H0M0S\") - xs:dayTimeDuration(\"P0DT0H0M0S\")",
            "(xs:dayTimeDuration(\"P10DT01H01M\") - xs:dayTimeDuration(\"P11DT02H02M\"))"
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
  xs:dayTimeDuration = [P1DT1H30M]
items = 1
  xs:dayTimeDuration = [PT0S]
items = 1
  xs:dayTimeDuration = [-P1DT1H1M]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/subtract-dayTimeDurations.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/subtract-dayTimeDurations.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating subtract-dayTimeDuration-from-time on concrete sequences in Java](/blog/java-xquery-op-subtract-daytimeduration-from-time/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

`xs:dayTimeDuration("P2DT12H") - xs:dayTimeDuration("P1DT10H30M")` yields `P1DT1H30M` of type `xs:dayTimeDuration`. Every query here returns that type, with `-P1DT1H1M` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `xs:dayTimeDuration("P2DT12H") - xs:dayTimeDuration("P1DT10H30M")`, if you saved only the text of `P1DT1H30M`, how would you recover `xs:dayTimeDuration` on readback? Which conversions would still be necessary if you kept the type?
