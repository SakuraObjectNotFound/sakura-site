---
title: "Evaluating local-name on concrete sequences in Java"
description: "Start with fn:count(fn:local-name((comment {\"A Comment Node\"}))). Saxon-HE 12.5 returns one item per query with these types in order — xs:integer → xs:string → xs:string. The counts look like copy and paste. Open the results before deciding."
pubDate: 2026-11-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 fn:count(fn:local-name((comment {\"A Comment Node\"}))) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:string → xs:string。单看数量像复制粘贴，展开内容再判断。"
---

The first query is `fn:count(fn:local-name((comment {"A Comment Node"})))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:count(fn:local-name((comment {\"A Comment Node\"})))",
            "fn:string(fn:local-name(element anElement {\"Some content\"}))",
            "fn:string(fn:local-name(attribute anAttribute {\"Attribute Value\"}))"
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
  xs:integer = [1]
items = 1
  xs:string = [anElement]
items = 1
  xs:string = [anAttribute]
```

Identify whether the result is a node, an atomic value or a container before serializing. The string value drops part of its structure. Assert names, namespaces or children directly on the original result when those matter.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/local-name.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/local-name.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating format-dateTime on concrete sequences in Java](/blog/java-xquery-fn-format-datetime/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`fn:count(fn:local-name((comment {"A Comment Node"})))` and query 2 each yield one item, yet the type changes from `xs:integer` to `xs:string`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:integer`, how should it handle the `xs:string` returned by `fn:string(fn:local-name(element anElement {"Some content"}))`?
