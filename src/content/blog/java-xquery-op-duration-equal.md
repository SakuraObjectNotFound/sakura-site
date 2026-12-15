---
title: "Evaluating duration-equal on concrete sequences in Java"
description: "Attendance stays steady. Look closer at who showed up. Start with xs:duration(\"PT0S\") eq xs:dayTimeDuration(\"PT0S\"). Saxon-HE 12.5 returns one item per query with these values in order — \"true\" → \"false\"."
pubDate: 2026-09-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "几轮点名人数没变，细看结果才有意思。从 xs:duration(\"PT0S\") eq xs:dayTimeDuration(\"PT0S\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"true\" → \"false\"。"
---

The first query is `xs:duration("PT0S") eq xs:dayTimeDuration("PT0S")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:duration(\"PT0S\") eq xs:dayTimeDuration(\"PT0S\")",
            "xs:duration(\"PT24H\") ne xs:duration(\"PT24H\")"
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
  xs:boolean = [true]
items = 1
  xs:boolean = [false]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/duration-equal.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/duration-equal.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating subtract-dayTimeDuration-from-dateTime on concrete sequences in Java](/blog/java-xquery-op-subtract-daytimeduration-from-datetime/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`xs:duration("PT0S") eq xs:dayTimeDuration("PT0S")` gives Java the boolean `true`. I would also assert the item type, `xs:boolean`. Passing the string `"false"` to `fn:boolean` gives `true` because the string has five characters.

## A question to consider

`xs:duration("PT0S") eq xs:dayTimeDuration("PT0S")` returned `true`. After a text round trip, would an `xs:boolean` cast and a call to `fn:boolean` both recover that value? Try the opposite value as well.
