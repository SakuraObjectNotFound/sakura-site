---
title: "Evaluating NodeTest on concrete sequences in Java"
description: "Same number of seats filled. Check the names each round. Start with (4, 5)[position() = 2][last() = 1][last() = 1][last()]. Saxon-HE 12.5 returns one item per query with these values in order — \"5\" → \"4\"."
pubDate: 2026-09-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "座位都坐满了，看看每轮坐的是谁。从 (4, 5)[position() = 2][last() = 1][last() = 1][last()] 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"5\" → \"4\"。"
---

The first query is `(4, 5)[position() = 2][last() = 1][last() = 1][last()]`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(4, 5)[position() = 2][last() = 1][last() = 1][last()]",
            "<e> <a/> <b/> </e>/(if(position() = 10) then (<e/>, .) else 4)"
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
  xs:integer = [5]
items = 1
  xs:integer = [4]
```

Track the current sequence and the action applied to each item. Filtering or expansion can change positions. Inspect the sequence immediately before and after that step.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/NodeTest.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/NodeTest.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating VarDecl on concrete sequences in Java](/blog/java-xquery-prod-vardecl/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`(4, 5)[position() = 2][last() = 1][last() = 1][last()]` yields `5` of type `xs:integer`. Every query here returns that type, with `4` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `(4, 5)[position() = 2][last() = 1][last() = 1][last()]`, if you saved only the text of `5`, how would you recover `xs:integer` on readback? Which conversions would still be necessary if you kept the type?
