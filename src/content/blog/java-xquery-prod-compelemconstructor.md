---
title: "Evaluating CompElemConstructor on concrete sequences in Java"
description: "The counts finish level. Bring on the values. Start with fn:string(element elem {'a', element a {}, 'b'}). Saxon-HE 12.5 returns one item per query with these types in order — xs:string → xs:integer → xs:boolean."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "数量这一关没分出胜负。让返回值上台。从 fn:string(element elem {'a', element a {}, 'b'}) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:integer → xs:boolean。"
---

The first query is `fn:string(element elem {'a', element a {}, 'b'})`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:string(element elem {'a', element a {}, 'b'})",
            "count((element elem {1, 'string', 1,2e3})/text())",
            "data(element foo {\"dsa\"}) instance of xs:untypedAtomic"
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
  xs:string = [ab]
items = 1
  xs:integer = [1]
items = 1
  xs:boolean = [true]
```

Identify whether the result is a node, an atomic value or a container before serializing. The string value drops part of its structure. Assert names, namespaces or children directly on the original result when those matter.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/CompElemConstructor.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/CompElemConstructor.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating CastableExpr on concrete sequences in Java](/blog/java-xquery-prod-castableexpr/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`fn:string(element elem {'a', element a {}, 'b'})` and query 2 each yield one item, yet the type changes from `xs:string` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:string`, how should it handle the `xs:integer` returned by `count((element elem {1, 'string', 1,2e3})/text())`?
