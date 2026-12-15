---
title: "Evaluating except on concrete sequences in Java"
description: "Same headcount. Can one type safely handle every result? Start with count(<e/>/(a except attribute {\"name\"} {()})). Saxon-HE 12.5 returns one item per query with these types in order — xs:integer → xs:boolean."
pubDate: 2026-03-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "同样的条目数，能放心用同一个类型接吗？从 count(<e/>/(a except attribute {\"name\"} {()})) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:boolean。"
---

The first query is `count(<e/>/(a except attribute {"name"} {()}))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "count(<e/>/(a except attribute {\"name\"} {()}))",
            "empty(<e/>/(author except schema-attribute))"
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
  xs:boolean = [true]
```

Nodes carry identity and document position. Two nodes that print the same text can come from different constructions. Track their origin when testing set membership or order.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/except.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/except.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating is-same-node on concrete sequences in Java](/blog/java-xquery-op-is-same-node/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

`count(<e/>/(a except attribute {"name"} {()}))` and query 2 each yield one item, yet the type changes from `xs:integer` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:integer`, how should it handle the `xs:boolean` returned by `empty(<e/>/(author except schema-attribute))`?
