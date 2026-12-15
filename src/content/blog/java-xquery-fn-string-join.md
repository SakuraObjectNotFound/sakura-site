---
title: "Evaluating string-join on concrete sequences in Java"
description: "Attendance stays steady. Look closer at who showed up. Start with fn:string-join(string-to-codepoints('abc'), '-'). Saxon-HE 12.5 returns one item per query with these types in order — xs:string → xs:integer → xs:boolean."
pubDate: 2026-08-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "几轮点名人数没变，细看结果才有意思。从 fn:string-join(string-to-codepoints('abc'), '-') 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:integer → xs:boolean。"
---

The first query is `fn:string-join(string-to-codepoints('abc'), '-')`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:string-join(string-to-codepoints('abc'), '-')",
            "fn:count(fn:string-join(\"\",\"A Character String\"))",
            "string-join((\"abc\", \"def\"), \"\") eq \"abcdef\""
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
  xs:string = [97-98-99]
items = 1
  xs:integer = [1]
items = 1
  xs:boolean = [true]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/string-join.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/string-join.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating deep-equal on concrete sequences in Java](/blog/java-xquery-fn-deep-equal/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`fn:string-join(string-to-codepoints('abc'), '-')` and query 2 each yield one item, yet the type changes from `xs:string` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:string`, how should it handle the `xs:integer` returned by `fn:count(fn:string-join("","A Character String"))`?
