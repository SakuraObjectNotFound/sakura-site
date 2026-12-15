---
title: "Evaluating upper-case on concrete sequences in Java"
description: "Same headcount. Can one type safely handle every result? Start with fn:upper-case(xs:string(\"This is a characte\")). Saxon-HE 12.5 returns one item per query with these types in order — xs:string → xs:boolean → xs:string."
pubDate: 2026-06-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "同样的条目数，能放心用同一个类型接吗？从 fn:upper-case(xs:string(\"This is a characte\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:boolean → xs:string。"
---

The first query is `fn:upper-case(xs:string("This is a characte"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:upper-case(xs:string(\"This is a characte\"))",
            "fn:upper-case(\"abc\") and fn:upper-case(\"abc\")",
            "fn:concat(fn:upper-case(\"abcde\"), fn:upper-case(\"fghi\"))"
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
  xs:string = [THIS IS A CHARACTE]
items = 1
  xs:boolean = [true]
items = 1
  xs:string = [ABCDEFGHI]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/upper-case.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/upper-case.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating contains on concrete sequences in Java](/blog/java-xquery-fn-contains/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`fn:upper-case(xs:string("This is a characte"))` and query 2 each yield one item, yet the type changes from `xs:string` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:string`, how should it handle the `xs:boolean` returned by `fn:upper-case("abc") and fn:upper-case("abc")`?
