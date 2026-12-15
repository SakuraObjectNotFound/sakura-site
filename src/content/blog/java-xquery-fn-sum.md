---
title: "Evaluating sum on concrete sequences in Java"
description: "A draw in the counting contest. Keep an eye on the type column. Start with fn:sum((xs:short(\"-32768\"),xs:short(\"32767\"))). Saxon-HE 12.5 returns one item per query with these types in order — xs:integer → xs:integer → xs:boolean."
pubDate: 2026-11-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "计数这场比赛平局，别漏看类型栏。从 fn:sum((xs:short(\"-32768\"),xs:short(\"32767\"))) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:integer → xs:boolean。"
---

The first query is `fn:sum((xs:short("-32768"),xs:short("32767")))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:sum((xs:short(\"-32768\"),xs:short(\"32767\")))",
            "fn:sum((xs:short(\"-27444\"),xs:short(\"-5324\")))",
            "sum((xs:float(1), 2, xs:untypedAtomic(\"3\"))) eq 6"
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
  xs:integer = [-1]
items = 1
  xs:integer = [-32768]
items = 1
  xs:boolean = [true]
```

Record the numeric input type beside the value. Identical printed digits can originate from integers, decimals or doubles, a distinction that matters to later division and rounding.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/sum.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/sum.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating iri-to-uri on concrete sequences in Java](/blog/java-xquery-fn-iri-to-uri/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`fn:sum((xs:short("-32768"),xs:short("32767")))` and query 3 each yield one item, yet the type changes from `xs:integer` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:integer`, how should it handle the `xs:boolean` returned by `sum((xs:float(1), 2, xs:untypedAtomic("3"))) eq 6`?
