---
title: "Evaluating round-half-to-even on concrete sequences in Java"
description: "Start with fn:round-half-to-even(xs:negativeInteger(\"-1\")). Saxon-HE 12.5 returns one item per query with these types in order — xs:negativeInteger → xs:boolean → xs:unsignedShort. The counts agree. Do the values and types get along too?"
pubDate: 2026-01-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 fn:round-half-to-even(xs:negativeInteger(\"-1\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:negativeInteger → xs:boolean → xs:unsignedShort。条目数很有默契，值和类型也这么整齐吗？"
---

The first query is `fn:round-half-to-even(xs:negativeInteger("-1"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:round-half-to-even(xs:negativeInteger(\"-1\"))",
            "round-half-to-even(3.567812E+3, 2) eq 3567.81E0",
            "fn:round-half-to-even(xs:unsignedShort(\"65535\"))"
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
  xs:negativeInteger = [-1]
items = 1
  xs:boolean = [true]
items = 1
  xs:unsignedShort = [65535]
```

Record the numeric input type beside the value. Identical printed digits can originate from integers, decimals or doubles, a distinction that matters to later division and rounding.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/round-half-to-even.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/round-half-to-even.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating in-scope-prefixes on concrete sequences in Java](/blog/java-xquery-fn-in-scope-prefixes/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`fn:round-half-to-even(xs:negativeInteger("-1"))` and query 2 each yield one item, yet the type changes from `xs:negativeInteger` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:negativeInteger`, how should it handle the `xs:boolean` returned by `round-half-to-even(3.567812E+3, 2) eq 3567.81E0`?
