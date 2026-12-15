---
title: "Evaluating translate on concrete sequences in Java"
description: "Don’t clock out after roll call. Read the name tags too. Start with fn:string-length(fn:translate(\"ABC\",\"ABC\",\"ABC\")). Saxon-HE 12.5 returns one item per query with these types in order — xs:integer → xs:boolean → xs:string."
pubDate: 2026-10-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "数完条目先别下班，再翻翻每一项的名牌。从 fn:string-length(fn:translate(\"ABC\",\"ABC\",\"ABC\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:boolean → xs:string。"
---

The first query is `fn:string-length(fn:translate("ABC","ABC","ABC"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:string-length(fn:translate(\"ABC\",\"ABC\",\"ABC\"))",
            "translate(\"argstr\", \"\", \"matrs\") eq \"argstr\"",
            "fn:string(fn:translate(\"ABC\", \"ABC\", \"ABC\"))"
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
  xs:integer = [3]
items = 1
  xs:boolean = [true]
items = 1
  xs:string = [ABC]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/translate.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/translate.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating seconds-from-time on concrete sequences in Java](/blog/java-xquery-fn-seconds-from-time/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`fn:string-length(fn:translate("ABC","ABC","ABC"))` and query 2 each yield one item, yet the type changes from `xs:integer` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:integer`, how should it handle the `xs:boolean` returned by `translate("argstr", "", "matrs") eq "argstr"`?
