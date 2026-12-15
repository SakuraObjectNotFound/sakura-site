---
title: "Evaluating normalize-space on concrete sequences in Java"
description: "Start with fn:normalize-space(fn:normalize-space(\" ABC\")). Saxon-HE 12.5 returns one item per query with these values in order — \"ABC\" → \"This text should contains no tabs\" → \"This is a charac\". The counter has one answer. Give the results a harder question."
pubDate: 2026-10-31
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 fn:normalize-space(fn:normalize-space(\" ABC\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"ABC\" → \"This text should contains no tabs\" → \"This is a charac\"。计数器给了同一个答案，换个问题考考它。"
---

The first query is `fn:normalize-space(fn:normalize-space(" ABC"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:normalize-space(fn:normalize-space(\" ABC\"))",
            "fn:normalize-space(\"This\ttext should contains no tabs\")",
            "fn:normalize-space(\"This is a charac\")"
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
  xs:string = [ABC]
items = 1
  xs:string = [This text should contains no tabs]
items = 1
  xs:string = [This is a charac]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/normalize-space.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/normalize-space.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating empty on concrete sequences in Java](/blog/java-xquery-fn-empty/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`fn:normalize-space(fn:normalize-space(" ABC"))` returns a string. Its value `ABC` contains 3 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `ABC`? Try the comparison again with an empty string.
