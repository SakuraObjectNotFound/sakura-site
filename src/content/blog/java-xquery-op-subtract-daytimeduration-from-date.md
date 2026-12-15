---
title: "Evaluating subtract-dayTimeDuration-from-date on concrete sequences in Java"
description: "Start with xs:date(\"2000-10-30\") - xs:dayTimeDuration(\"P3DT1H15M\"). Saxon-HE 12.5 returns one item per query with these values in order — \"2000-10-26\" → \"1983-11-17Z\" → \"1970-01-01Z\". Same headcount. Can one type safely handle every result?"
pubDate: 2026-04-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 xs:date(\"2000-10-30\") - xs:dayTimeDuration(\"P3DT1H15M\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"2000-10-26\" → \"1983-11-17Z\" → \"1970-01-01Z\"。同样的条目数，能放心用同一个类型接吗？"
---

The first query is `xs:date("2000-10-30") - xs:dayTimeDuration("P3DT1H15M")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:date(\"2000-10-30\") - xs:dayTimeDuration(\"P3DT1H15M\")",
            "xs:date(\"1983-11-17Z\") - xs:dayTimeDuration(\"P0DT0H0M0S\")",
            "xs:date(\"1970-01-01Z\") - xs:dayTimeDuration(\"P0DT0H0M0S\")"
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
  xs:date = [2000-10-26]
items = 1
  xs:date = [1983-11-17Z]
items = 1
  xs:date = [1970-01-01Z]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/subtract-dayTimeDuration-from-date.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/subtract-dayTimeDuration-from-date.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating base64Binary-greater-than on concrete sequences in Java](/blog/java-xquery-op-base64binary-greater-than/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`xs:date("2000-10-30") - xs:dayTimeDuration("P3DT1H15M")` yields `2000-10-26` of type `xs:date`. Every query here returns that type, with `1970-01-01Z` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `xs:date("2000-10-30") - xs:dayTimeDuration("P3DT1H15M")`, if you saved only the text of `2000-10-26`, how would you recover `xs:date` on readback? Which conversions would still be necessary if you kept the type?
