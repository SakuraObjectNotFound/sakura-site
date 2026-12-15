---
title: "Evaluating DirElemContent on concrete sequences in Java"
description: "A dead heat on numbers. Time for an identity check. Start with data(<e>dsa</e>) instance of xs:untypedAtomic. Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:integer → xs:integer."
pubDate: 2026-06-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "每轮一样多，下一步该查条目的身份证了。从 data(<e>dsa</e>) instance of xs:untypedAtomic 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:integer → xs:integer。"
---

The first query is `data(<e>dsa</e>) instance of xs:untypedAtomic`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "data(<e>dsa</e>) instance of xs:untypedAtomic",
            "count((<elem>{1,'a',<a/>,3.5,4e2}</elem>)/text())",
            "count((<elem>{1,'a',3.5,4e2}</elem>)/text())"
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
  xs:integer = [2]
items = 1
  xs:integer = [1]
```

Identify whether the result is a node, an atomic value or a container before serializing. The string value drops part of its structure. Assert names, namespaces or children directly on the original result when those matter.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/DirElemContent.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/DirElemContent.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating InstanceofExpr on concrete sequences in Java](/blog/java-xquery-prod-instanceofexpr/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`data(<e>dsa</e>) instance of xs:untypedAtomic` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:integer` returned by `count((<elem>{1,'a',<a/>,3.5,4e2}</elem>)/text())`?
