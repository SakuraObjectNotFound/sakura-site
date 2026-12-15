---
title: "Evaluating node-name on concrete sequences in Java"
description: "Start with empty(node-name( comment { \"comments have no name \" } ) ). Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:NCName → xs:integer. Attendance stays steady. Look closer at who showed up."
pubDate: 2026-01-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 empty(node-name( comment { \"comments have no name \" } ) ) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:NCName → xs:integer。几轮点名人数没变，细看结果才有意思。"
---

The first query is `empty(node-name( comment { "comments have no name " } ) )`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "empty(node-name( comment { \"comments have no name \" } ) )",
            "fn:local-name-from-QName(fn:node-name(<shoe size = \"5\"/>))",
            "fn:count(fn:local-name-from-QName(fn:node-name(text {\"\"})))"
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
  xs:NCName = [shoe]
items = 1
  xs:integer = [0]
```

Identify whether the result is a node, an atomic value or a container before serializing. The string value drops part of its structure. Assert names, namespaces or children directly on the original result when those matter.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/node-name.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/node-name.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating timezone-from-date on concrete sequences in Java](/blog/java-xquery-fn-timezone-from-date/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`empty(node-name( comment { "comments have no name " } ) )` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:NCName`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:NCName` returned by `fn:local-name-from-QName(fn:node-name(<shoe size = "5"/>))`?
