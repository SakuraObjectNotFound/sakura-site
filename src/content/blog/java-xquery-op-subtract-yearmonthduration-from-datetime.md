---
title: "Evaluating subtract-yearMonthDuration-from-dateTime on concrete sequences in Java"
description: "Start with xs:dateTime(\"2000-10-30T11:12:00\") - xs:yearMonthDuration(\"P1Y2M\"). Saxon-HE 12.5 returns one item per query with these values in order — \"1999-08-30T11:12:00\" → \"2030-12-31T23:59:59Z\" → \"1996-04-07T01:40:52Z\". The counts agree. Do the values and types get along too?"
pubDate: 2026-04-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 xs:dateTime(\"2000-10-30T11:12:00\") - xs:yearMonthDuration(\"P1Y2M\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"1999-08-30T11:12:00\" → \"2030-12-31T23:59:59Z\" → \"1996-04-07T01:40:52Z\"。条目数很有默契，值和类型也这么整齐吗？"
---

The first query is `xs:dateTime("2000-10-30T11:12:00") - xs:yearMonthDuration("P1Y2M")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:dateTime(\"2000-10-30T11:12:00\") - xs:yearMonthDuration(\"P1Y2M\")",
            "xs:dateTime(\"2030-12-31T23:59:59Z\") - xs:yearMonthDuration(\"P0Y0M\")",
            "xs:dateTime(\"1996-04-07T01:40:52Z\") - xs:yearMonthDuration(\"P0Y0M\")"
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
  xs:dateTime = [1999-08-30T11:12:00]
items = 1
  xs:dateTime = [2030-12-31T23:59:59Z]
items = 1
  xs:dateTime = [1996-04-07T01:40:52Z]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/subtract-yearMonthDuration-from-dateTime.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/subtract-yearMonthDuration-from-dateTime.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating base64Binary-greater-than on concrete sequences in Java](/blog/java-xquery-op-base64binary-greater-than/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`xs:dateTime("2000-10-30T11:12:00") - xs:yearMonthDuration("P1Y2M")` yields `1999-08-30T11:12:00` of type `xs:dateTime`. Every query here returns that type, with `1996-04-07T01:40:52Z` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `xs:dateTime("2000-10-30T11:12:00") - xs:yearMonthDuration("P1Y2M")`, if you saved only the text of `1999-08-30T11:12:00`, how would you recover `xs:dateTime` on readback? Which conversions would still be necessary if you kept the type?
