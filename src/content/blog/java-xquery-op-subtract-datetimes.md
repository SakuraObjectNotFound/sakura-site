---
title: "Evaluating subtract-dateTimes on concrete sequences in Java"
description: "The counts finish level. Bring on the values. Start with xs:dateTime(\"0001-01-01T01:01:01Z\") - xs:dateTime(\"2005-07-06T12:12:12Z\"). Saxon-HE 12.5 returns one item per query with these values in order — \"-P732132DT11H11M11S\" → \"P337DT2H12M\" → \"P730D\"."
pubDate: 2026-11-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "数量这一关没分出胜负。让返回值上台。从 xs:dateTime(\"0001-01-01T01:01:01Z\") - xs:dateTime(\"2005-07-06T12:12:12Z\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"-P732132DT11H11M11S\" → \"P337DT2H12M\" → \"P730D\"。"
---

The first query is `xs:dateTime("0001-01-01T01:01:01Z") - xs:dateTime("2005-07-06T12:12:12Z")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:dateTime(\"0001-01-01T01:01:01Z\") - xs:dateTime(\"2005-07-06T12:12:12Z\")",
            "xs:dateTime(\"2000-10-30T06:12:00-05:00\") - xs:dateTime(\"1999-11-28T09:00:00Z\")",
            "xs:dateTime(\"2000-02-03T02:09:07-06:00\") - xs:dateTime(\"1998-02-03T02:09:07-06:00\")"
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
  xs:dayTimeDuration = [-P732132DT11H11M11S]
items = 1
  xs:dayTimeDuration = [P337DT2H12M]
items = 1
  xs:dayTimeDuration = [P730D]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/subtract-dateTimes.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/subtract-dateTimes.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating subtract-dates on concrete sequences in Java](/blog/java-xquery-op-subtract-dates/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`xs:dateTime("0001-01-01T01:01:01Z") - xs:dateTime("2005-07-06T12:12:12Z")` yields `-P732132DT11H11M11S` of type `xs:dayTimeDuration`. Every query here returns that type, with `P730D` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `xs:dateTime("0001-01-01T01:01:01Z") - xs:dateTime("2005-07-06T12:12:12Z")`, if you saved only the text of `-P732132DT11H11M11S`, how would you recover `xs:dayTimeDuration` on readback? Which conversions would still be necessary if you kept the type?
