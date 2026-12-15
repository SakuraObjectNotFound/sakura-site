---
title: "Evaluating add-dayTimeDuration-to-date on concrete sequences in Java"
description: "A dead heat on numbers. Time for an identity check. Start with xs:date(\"1983-11-17Z\") + xs:dayTimeDuration(\"P0DT0H0M0S\"). Saxon-HE 12.5 returns one item per query with these values in order — \"1983-11-17Z\" → \"1970-01-01Z\" → \"2030-12-31Z\"."
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "每轮一样多，下一步该查条目的身份证了。从 xs:date(\"1983-11-17Z\") + xs:dayTimeDuration(\"P0DT0H0M0S\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"1983-11-17Z\" → \"1970-01-01Z\" → \"2030-12-31Z\"。"
---

The first query is `xs:date("1983-11-17Z") + xs:dayTimeDuration("P0DT0H0M0S")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:date(\"1983-11-17Z\") + xs:dayTimeDuration(\"P0DT0H0M0S\")",
            "xs:date(\"1970-01-01Z\") + xs:dayTimeDuration(\"P0DT0H0M0S\")",
            "xs:date(\"2030-12-31Z\") + xs:dayTimeDuration(\"P0DT0H0M0S\")"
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
  xs:date = [1983-11-17Z]
items = 1
  xs:date = [1970-01-01Z]
items = 1
  xs:date = [2030-12-31Z]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/add-dayTimeDuration-to-date.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/add-dayTimeDuration-to-date.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating add-dayTimeDuration-to-time on concrete sequences in Java](/blog/java-xquery-op-add-daytimeduration-to-time/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`xs:date("1983-11-17Z") + xs:dayTimeDuration("P0DT0H0M0S")` yields `1983-11-17Z` of type `xs:date`. Every query here returns that type, with `2030-12-31Z` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `xs:date("1983-11-17Z") + xs:dayTimeDuration("P0DT0H0M0S")`, if you saved only the text of `1983-11-17Z`, how would you recover `xs:date` on readback? Which conversions would still be necessary if you kept the type?
