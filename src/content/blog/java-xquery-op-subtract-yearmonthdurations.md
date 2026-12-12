---
title: "Evaluating subtract-yearMonthDurations on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine subtract-yearMonthDurations. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-03-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 年月时长求差。本例并排记录每次查询返回的条目数量和内容，跟踪 subtract-yearMonthDurations 在不同输入上的结果。"
---

The first query is `xs:yearMonthDuration("P0Y0M") - xs:yearMonthDuration("P0Y0M")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:yearMonthDuration(\"P0Y0M\") - xs:yearMonthDuration(\"P0Y0M\")",
            "xs:yearMonthDuration(\"P1000Y6M\") - xs:yearMonthDuration(\"P0Y0M\")",
            "xs:yearMonthDuration(\"P0Y0M\") - xs:yearMonthDuration(\"P1000Y6M\")"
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
  xs:yearMonthDuration = [P0M]
items = 1
  xs:yearMonthDuration = [P1000Y6M]
items = 1
  xs:yearMonthDuration = [-P1000Y6M]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/subtract-yearMonthDurations.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/subtract-yearMonthDurations.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating except on concrete sequences in Java](/blog/java-xquery-op-except/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

`xs:yearMonthDuration("P0Y0M") - xs:yearMonthDuration("P0Y0M")` yields `P0M` of type `xs:yearMonthDuration`. Every query here returns that type, with `-P1000Y6M` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `xs:yearMonthDuration("P0Y0M") - xs:yearMonthDuration("P0Y0M")`, if you saved only the text of `P0M`, how would you recover `xs:yearMonthDuration` on readback? Which conversions would still be necessary if you kept the type?
