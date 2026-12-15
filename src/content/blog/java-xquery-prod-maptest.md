---
title: "Evaluating MapTest on concrete sequences in Java"
description: "Start with map{1:\"London\", \"London\":1} instance of map(*). Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:boolean → xs:integer. A tie on count. Values and types get the tiebreaker."
pubDate: 2026-01-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 map{1:\"London\", \"London\":1} instance of map(*) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:boolean → xs:integer。数量打成平手，内容和类型还得加赛。"
---

The first query is `map{1:"London", "London":1} instance of map(*)`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "map{1:\"London\", \"London\":1} instance of map(*)",
            "map{1:\"London\", \"London\":1} instance of map(xs:integer, xs:string)",
            "map{1:2, 2:4, 3:6}(2)"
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
items = 1
  xs:integer = [4]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/MapTest.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/MapTest.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating StringConstructor on concrete sequences in Java](/blog/java-xquery-prod-stringconstructor/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`map{1:"London", "London":1} instance of map(*)` and query 3 each yield one item, yet the type changes from `xs:boolean` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:integer` returned by `map{1:2, 2:4, 3:6}(2)`?
