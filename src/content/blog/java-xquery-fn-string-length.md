---
title: "Evaluating string-length on concrete sequences in Java"
description: "Same headcount. Can one type safely handle every result? Start with fn:string-length(xs:string(\"This is a characte\")). Saxon-HE 12.5 returns one item per query with these types in order — xs:integer → xs:boolean → xs:integer."
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "同样的条目数，能放心用同一个类型接吗？从 fn:string-length(xs:string(\"This is a characte\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:boolean → xs:integer。"
---

The first query is `fn:string-length(xs:string("This is a characte"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:string-length(xs:string(\"This is a characte\"))",
            "fn:string-length(\"abc\") and fn:string-length(\"abc\")",
            "fn:string-length(\"zzzzz\") + fn:string-length(\"zzzzz\")"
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
  xs:integer = [18]
items = 1
  xs:boolean = [true]
items = 1
  xs:integer = [10]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/string-length.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/string-length.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating min on concrete sequences in Java](/blog/java-xquery-fn-min/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`fn:string-length(xs:string("This is a characte"))` and query 2 each yield one item, yet the type changes from `xs:integer` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:integer`, how should it handle the `xs:boolean` returned by `fn:string-length("abc") and fn:string-length("abc")`?
