---
title: "Evaluating numeric-multiply on concrete sequences in Java"
description: "Start with (xs:float(6) * xs:float(2)) instance of xs:float. Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:integer → xs:integer. A draw in the counting contest. Keep an eye on the type column."
pubDate: 2026-10-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 (xs:float(6) * xs:float(2)) instance of xs:float 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:integer → xs:integer。计数这场比赛平局，别漏看类型栏。"
---

The first query is `(xs:float(6) * xs:float(2)) instance of xs:float`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(xs:float(6) * xs:float(2)) instance of xs:float",
            "xs:positiveInteger(\"1\") * xs:positiveInteger(\"1\")",
            "xs:unsignedShort(\"0\") * xs:unsignedShort(\"44633\")"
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
  xs:integer = [1]
items = 1
  xs:integer = [0]
```

Record the numeric input type beside the value. Identical printed digits can originate from integers, decimals or doubles, a distinction that matters to later division and rounding.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/numeric-multiply.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/numeric-multiply.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating gMonthDay-equal on concrete sequences in Java](/blog/java-xquery-op-gmonthday-equal/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`(xs:float(6) * xs:float(2)) instance of xs:float` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:integer` returned by `xs:positiveInteger("1") * xs:positiveInteger("1")`?
