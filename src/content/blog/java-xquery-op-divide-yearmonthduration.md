---
title: "Evaluating divide-yearMonthDuration on concrete sequences in Java"
description: "A dead heat on numbers. Time for an identity check. Start with xs:yearMonthDuration(\"P0Y0M\") div xs:double(\"0.1\"). Saxon-HE 12.5 returns one item per query with these types in order — xs:yearMonthDuration → xs:string → xs:yearMonthDuration."
pubDate: 2026-05-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "每轮一样多，下一步该查条目的身份证了。从 xs:yearMonthDuration(\"P0Y0M\") div xs:double(\"0.1\") 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:yearMonthDuration → xs:string → xs:yearMonthDuration。"
---

The first query is `xs:yearMonthDuration("P0Y0M") div xs:double("0.1")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:yearMonthDuration(\"P0Y0M\") div xs:double(\"0.1\")",
            "fn:string(xs:yearMonthDuration(\"P03Y08M\") div 2.0)",
            "(xs:yearMonthDuration(\"P10Y01M\") div -2.0)"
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
  xs:yearMonthDuration = [P0M]
items = 1
  xs:string = [P1Y10M]
items = 1
  xs:yearMonthDuration = [-P5Y]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/divide-yearMonthDuration.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/divide-yearMonthDuration.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating multiply-dayTimeDuration on concrete sequences in Java](/blog/java-xquery-op-multiply-daytimeduration/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`xs:yearMonthDuration("P0Y0M") div xs:double("0.1")` and query 2 each yield one item, yet the type changes from `xs:yearMonthDuration` to `xs:string`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:yearMonthDuration`, how should it handle the `xs:string` returned by `fn:string(xs:yearMonthDuration("P03Y08M") div 2.0)`?
