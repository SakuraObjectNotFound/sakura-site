---
title: "Evaluating subtract-dayTimeDuration-from-time on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine subtract-dayTimeDuration-from-time. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-03-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 日时分秒时长与时刻求差。本例并排记录每次查询返回的条目数量和内容，跟踪 subtract-dayTimeDuration-from-time 在不同输入上的结果。"
---

The first query is `xs:time("11:12:00") - xs:dayTimeDuration("P3DT1H15M")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:time(\"11:12:00\") - xs:dayTimeDuration(\"P3DT1H15M\")",
            "xs:time(\"00:00:00Z\") - xs:dayTimeDuration(\"P0DT0H0M0S\")",
            "xs:time(\"23:59:59Z\") - xs:dayTimeDuration(\"P0DT0H0M0S\")"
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
  xs:time = [09:57:00]
items = 1
  xs:time = [00:00:00Z]
items = 1
  xs:time = [23:59:59Z]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/subtract-dayTimeDuration-from-time.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/subtract-dayTimeDuration-from-time.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating numeric-equal on concrete sequences in Java](/blog/java-xquery-op-numeric-equal/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

`xs:time("11:12:00") - xs:dayTimeDuration("P3DT1H15M")` yields `09:57:00` of type `xs:time`. Every query here returns that type, with `23:59:59Z` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `xs:time("11:12:00") - xs:dayTimeDuration("P3DT1H15M")`, if you saved only the text of `09:57:00`, how would you recover `xs:time` on readback? Which conversions would still be necessary if you kept the type?
