---
title: "Evaluating LetClause on concrete sequences in Java"
description: "Start with let $var as xs:string := \"A String\" return $var. Saxon-HE 12.5 returns one item per query with these types in order — xs:string → xs:boolean → xs:boolean. The counter has one answer. Give the results a harder question."
pubDate: 2026-04-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 let $var as xs:string := \"A String\" return $var 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:boolean → xs:boolean。计数器给了同一个答案，换个问题考考它。"
---

The first query is `let $var as xs:string := "A String" return $var`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "let $var as xs:string := \"A String\" return $var",
            "let $var as xs:boolean := fn:true() return $var",
            "let $var as xs:boolean := fn:false() return $var"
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
  xs:string = [A String]
items = 1
  xs:boolean = [true]
items = 1
  xs:boolean = [false]
```

Track the current sequence and the action applied to each item. Filtering or expansion can change positions. Inspect the sequence immediately before and after that step.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/LetClause.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/LetClause.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating AxisStep on concrete sequences in Java](/blog/java-xquery-prod-axisstep/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`let $var as xs:string := "A String" return $var` and query 2 each yield one item, yet the type changes from `xs:string` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:string`, how should it handle the `xs:boolean` returned by `let $var as xs:boolean := fn:true() return $var`?
