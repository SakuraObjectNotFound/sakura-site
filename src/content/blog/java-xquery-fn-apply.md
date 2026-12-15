---
title: "Evaluating apply on concrete sequences in Java"
description: "Start with apply(substring('flower', ?, ?), [ 3, 2 ]). Saxon-HE 12.5 returns one item per query with these types in order — xs:string → xs:integer. The counter has one answer. Give the results a harder question."
pubDate: 2026-06-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 apply(substring('flower', ?, ?), [ 3, 2 ]) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:integer。计数器给了同一个答案，换个问题考考它。"
---

The first query is `apply(substring('flower', ?, ?), [ 3, 2 ])`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "apply(substring('flower', ?, ?), [ 3, 2 ])",
            "let $func := function($a,$b,$c) { $a + $b + $c }\n           , $args := [ 1, 2, 3 ]\n         return apply($func, $args)"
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
  xs:string = [ow]
items = 1
  xs:integer = [6]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/apply.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/apply.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating for-each-pair on concrete sequences in Java](/blog/java-xquery-fn-for-each-pair/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`apply(substring('flower', ?, ?), [ 3, 2 ])` and query 2 each yield one item, yet the type changes from `xs:string` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:string`, how should it handle the `xs:integer` returned by `let $func := function($a,$b,$c) { $a + $b + $c } , $args := [ 1, 2, 3 ] return apply($func, $args)`?
