---
title: "Evaluating codepoints-to-string on concrete sequences in Java"
description: "The counter has one answer. Give the results a harder question. Start with fn:boolean(fn:codepoints-to-string( 65 to 76 )). Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:string → xs:string."
pubDate: 2026-10-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "计数器给了同一个答案，换个问题考考它。从 fn:boolean(fn:codepoints-to-string( 65 to 76 )) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:string → xs:string。"
---

The first query is `fn:boolean(fn:codepoints-to-string( 65 to 76 ))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:boolean(fn:codepoints-to-string( 65 to 76 ))",
            "codepoints-to-string((98,223,1682,12365,63744))",
            "fn:concat(fn:codepoints-to-string((49,97)),\"1a\")"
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
  xs:string = [bßڒき豈]
items = 1
  xs:string = [1a1a]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/codepoints-to-string.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/codepoints-to-string.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating seconds-from-duration on concrete sequences in Java](/blog/java-xquery-fn-seconds-from-duration/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`fn:boolean(fn:codepoints-to-string( 65 to 76 ))` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:string`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:string` returned by `codepoints-to-string((98,223,1682,12365,63744))`?
