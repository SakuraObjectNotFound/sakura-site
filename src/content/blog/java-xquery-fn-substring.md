---
title: "Evaluating substring on concrete sequences in Java"
description: "Start with substring(\"12345\", -1 div 0E0, 1 div 0E0) eq \"\". Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:integer → xs:string. Don’t clock out after roll call. Read the name tags too."
pubDate: 2026-07-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 substring(\"12345\", -1 div 0E0, 1 div 0E0) eq \"\" 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:integer → xs:string。数完条目先别下班，再翻翻每一项的名牌。"
---

The first query is `substring("12345", -1 div 0E0, 1 div 0E0) eq ""`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "substring(\"12345\", -1 div 0E0, 1 div 0E0) eq \"\"",
            "fn:count(fn:substring(\"12345\", 1, 0 div 0E0))",
            "fn:substring(fn:substring(\"ABCDE\",1),1)"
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
  xs:integer = [1]
items = 1
  xs:string = [ABCDE]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/substring.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/substring.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating for-each on concrete sequences in Java](/blog/java-xquery-fn-for-each/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`substring("12345", -1 div 0E0, 1 div 0E0) eq ""` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:integer` returned by `fn:count(fn:substring("12345", 1, 0 div 0E0))`?
