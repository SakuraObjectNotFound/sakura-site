---
title: "Evaluating subtract-times on concrete sequences in Java"
description: "Attendance stays steady. Look closer at who showed up. Start with (xs:time(\"13:00:00Z\") - xs:time(\"17:00:00Z\")). Saxon-HE 12.5 returns one item per query with these values in order — \"-PT4H\" → \"PT8H3M35S\" → \"-PT8H3M35S\"."
pubDate: 2026-09-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "几轮点名人数没变，细看结果才有意思。从 (xs:time(\"13:00:00Z\") - xs:time(\"17:00:00Z\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"-PT4H\" → \"PT8H3M35S\" → \"-PT8H3M35S\"。"
---

The first query is `(xs:time("13:00:00Z") - xs:time("17:00:00Z"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(xs:time(\"13:00:00Z\") - xs:time(\"17:00:00Z\"))",
            "xs:time(\"08:03:35Z\") - xs:time(\"00:00:00Z\")",
            "xs:time(\"00:00:00Z\") - xs:time(\"08:03:35Z\")"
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
  xs:dayTimeDuration = [-PT4H]
items = 1
  xs:dayTimeDuration = [PT8H3M35S]
items = 1
  xs:dayTimeDuration = [-PT8H3M35S]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/subtract-times.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/subtract-times.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating numeric-divide on concrete sequences in Java](/blog/java-xquery-op-numeric-divide/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`(xs:time("13:00:00Z") - xs:time("17:00:00Z"))` yields `-PT4H` of type `xs:dayTimeDuration`. Every query here returns that type, with `-PT8H3M35S` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `(xs:time("13:00:00Z") - xs:time("17:00:00Z"))`, if you saved only the text of `-PT4H`, how would you recover `xs:dayTimeDuration` on readback? Which conversions would still be necessary if you kept the type?
