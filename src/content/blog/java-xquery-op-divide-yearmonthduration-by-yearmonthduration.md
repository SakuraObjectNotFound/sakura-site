---
title: "Evaluating divide-yearMonthDuration-by-yearMonthDuration on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine divide-yearMonthDuration-by-yearMonthDuration. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-11-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 年月时长与年月时长相除。本例并排记录每次查询返回的条目数量和内容，跟踪 divide-yearMonthDuration-by-yearMonthDuration 在不同输入上的结果。"
---

The first query is `xs:yearMonthDuration("P0Y0M") div xs:yearMonthDuration("P0Y1M")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:yearMonthDuration(\"P0Y0M\") div xs:yearMonthDuration(\"P0Y1M\")",
            "xs:yearMonthDuration(\"P3Y4M\") div xs:yearMonthDuration(\"-P1Y4M\")",
            "xs:yearMonthDuration(\"P1000Y6M\") div xs:yearMonthDuration(\"P0Y1M\")"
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
  xs:decimal = [0]
items = 1
  xs:decimal = [-2.5]
items = 1
  xs:decimal = [12006]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/divide-yearMonthDuration-by-yearMonthDuration.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/divide-yearMonthDuration-by-yearMonthDuration.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating union on concrete sequences in Java](/blog/java-xquery-op-union/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`xs:yearMonthDuration("P0Y0M") div xs:yearMonthDuration("P0Y1M")` yields `0` of type `xs:decimal`. Every query here returns that type, with `12006` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `xs:yearMonthDuration("P0Y0M") div xs:yearMonthDuration("P0Y1M")`, if you saved only the text of `0`, how would you recover `xs:decimal` on readback? Which conversions would still be necessary if you kept the type?
