---
title: "Evaluating subtract-yearMonthDuration-from-date on concrete sequences in Java"
description: "Start with xs:date(\"2000-02-29Z\") - xs:yearMonthDuration(\"P1Y\"). Saxon-HE 12.5 returns one item per query with these values in order — \"1999-02-28Z\" → \"1999-08-30\" → \"1983-11-17Z\". Attendance stays steady. Look closer at who showed up."
pubDate: 2026-05-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 xs:date(\"2000-02-29Z\") - xs:yearMonthDuration(\"P1Y\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"1999-02-28Z\" → \"1999-08-30\" → \"1983-11-17Z\"。几轮点名人数没变，细看结果才有意思。"
---

The first query is `xs:date("2000-02-29Z") - xs:yearMonthDuration("P1Y")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:date(\"2000-02-29Z\") - xs:yearMonthDuration(\"P1Y\")",
            "xs:date(\"2000-10-30\") - xs:yearMonthDuration(\"P1Y2M\")",
            "xs:date(\"1983-11-17Z\") - xs:yearMonthDuration(\"P0Y0M\")"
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
  xs:date = [1999-02-28Z]
items = 1
  xs:date = [1999-08-30]
items = 1
  xs:date = [1983-11-17Z]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/subtract-yearMonthDuration-from-date.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/subtract-yearMonthDuration-from-date.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating date-equal on concrete sequences in Java](/blog/java-xquery-op-date-equal/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`xs:date("2000-02-29Z") - xs:yearMonthDuration("P1Y")` yields `1999-02-28Z` of type `xs:date`. Every query here returns that type, with `1983-11-17Z` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `xs:date("2000-02-29Z") - xs:yearMonthDuration("P1Y")`, if you saved only the text of `1999-02-28Z`, how would you recover `xs:date` on readback? Which conversions would still be necessary if you kept the type?
