---
title: "Evaluating days-from-duration on concrete sequences in Java"
description: "The counts look like copy and paste. Open the results before deciding. Start with fn:days-from-duration(xs:yearMonthDuration('P1Y')). Saxon-HE 12.5 returns one item per query with these values in order — \"0\" → \"3\" → \"5\"."
pubDate: 2026-02-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "单看数量像复制粘贴，展开内容再判断。从 fn:days-from-duration(xs:yearMonthDuration('P1Y')) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"0\" → \"3\" → \"5\"。"
---

The first query is `fn:days-from-duration(xs:yearMonthDuration('P1Y'))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:days-from-duration(xs:yearMonthDuration('P1Y'))",
            "fn:days-from-duration(xs:dayTimeDuration(\"P3DT10H\"))",
            "fn:days-from-duration(xs:dayTimeDuration(\"P3DT55H\"))"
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
  xs:integer = [0]
items = 1
  xs:integer = [3]
items = 1
  xs:integer = [5]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/days-from-duration.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/days-from-duration.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating format-integer on concrete sequences in Java](/blog/java-xquery-fn-format-integer/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`fn:days-from-duration(xs:yearMonthDuration('P1Y'))` yields `0` of type `xs:integer`. Every query here returns that type, with `5` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `fn:days-from-duration(xs:yearMonthDuration('P1Y'))`, if you saved only the text of `0`, how would you recover `xs:integer` on readback? Which conversions would still be necessary if you kept the type?
