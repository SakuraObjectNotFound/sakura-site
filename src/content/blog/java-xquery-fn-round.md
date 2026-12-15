---
title: "Evaluating round on concrete sequences in Java"
description: "The counter has one answer. Give the results a harder question. Start with fn:round(xs:nonNegativeInteger(\"0\")). Saxon-HE 12.5 returns one item per query with these types in order — xs:nonNegativeInteger → xs:unsignedShort → xs:float."
pubDate: 2026-05-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "计数器给了同一个答案，换个问题考考它。从 fn:round(xs:nonNegativeInteger(\"0\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:nonNegativeInteger → xs:unsignedShort → xs:float。"
---

The first query is `fn:round(xs:nonNegativeInteger("0"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:round(xs:nonNegativeInteger(\"0\"))",
            "fn:round(xs:unsignedShort(\"65535\"))",
            "fn:round(xs:float(\"-3.4028235E38\"))"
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
  xs:nonNegativeInteger = [0]
items = 1
  xs:unsignedShort = [65535]
items = 1
  xs:float = [-3.4028235E38]
```

Record the numeric input type beside the value. Identical printed digits can originate from integers, decimals or doubles, a distinction that matters to later division and rounding.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/round.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/round.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating insert-before on concrete sequences in Java](/blog/java-xquery-fn-insert-before/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`fn:round(xs:nonNegativeInteger("0"))` and query 2 each yield one item, yet the type changes from `xs:nonNegativeInteger` to `xs:unsignedShort`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:nonNegativeInteger`, how should it handle the `xs:unsignedShort` returned by `fn:round(xs:unsignedShort("65535"))`?
