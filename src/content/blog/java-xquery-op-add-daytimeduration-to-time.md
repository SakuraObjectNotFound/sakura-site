---
title: "Evaluating add-dayTimeDuration-to-time on concrete sequences in Java"
description: "The counts look like copy and paste. Open the results before deciding. Start with xs:time(\"11:12:00\") + xs:dayTimeDuration(\"P3DT1H15M\"). Saxon-HE 12.5 returns one item per query with these values in order — \"12:27:00\" → \"00:00:00Z\" → \"23:59:59Z\"."
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "单看数量像复制粘贴，展开内容再判断。从 xs:time(\"11:12:00\") + xs:dayTimeDuration(\"P3DT1H15M\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"12:27:00\" → \"00:00:00Z\" → \"23:59:59Z\"。"
---

The first query is `xs:time("11:12:00") + xs:dayTimeDuration("P3DT1H15M")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:time(\"11:12:00\") + xs:dayTimeDuration(\"P3DT1H15M\")",
            "xs:time(\"00:00:00Z\") + xs:dayTimeDuration(\"P0DT0H0M0S\")",
            "xs:time(\"23:59:59Z\") + xs:dayTimeDuration(\"P0DT0H0M0S\")"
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
  xs:time = [12:27:00]
items = 1
  xs:time = [00:00:00Z]
items = 1
  xs:time = [23:59:59Z]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/add-dayTimeDuration-to-time.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/add-dayTimeDuration-to-time.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating subtract-dateTimes on concrete sequences in Java](/blog/java-xquery-op-subtract-datetimes/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`xs:time("11:12:00") + xs:dayTimeDuration("P3DT1H15M")` yields `12:27:00` of type `xs:time`. Every query here returns that type, with `23:59:59Z` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `xs:time("11:12:00") + xs:dayTimeDuration("P3DT1H15M")`, if you saved only the text of `12:27:00`, how would you recover `xs:time` on readback? Which conversions would still be necessary if you kept the type?
