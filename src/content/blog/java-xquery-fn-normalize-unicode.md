---
title: "Evaluating normalize-unicode on concrete sequences in Java"
description: "Start with normalize-unicode('Nothing to normalize.', 'nFc'). Saxon-HE 12.5 returns one item per query with these types in order — xs:string → xs:boolean → xs:string. A tie on count. Values and types get the tiebreaker."
pubDate: 2026-02-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 normalize-unicode('Nothing to normalize.', 'nFc') 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:boolean → xs:string。数量打成平手，内容和类型还得加赛。"
---

The first query is `normalize-unicode('Nothing to normalize.', 'nFc')`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "normalize-unicode('Nothing to normalize.', 'nFc')",
            "normalize-unicode(\"f oo\", \"NFC\") eq \"f oo\"",
            "fn:lower-case(fn:normalize-unicode(\"NORMALIZEDSTRING\"))"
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
  xs:string = [Nothing to normalize.]
items = 1
  xs:boolean = [true]
items = 1
  xs:string = [normalizedstring]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/normalize-unicode.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/normalize-unicode.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating reverse on concrete sequences in Java](/blog/java-xquery-fn-reverse/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`normalize-unicode('Nothing to normalize.', 'nFc')` and query 2 each yield one item, yet the type changes from `xs:string` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:string`, how should it handle the `xs:boolean` returned by `normalize-unicode("f oo", "NFC") eq "f oo"`?
