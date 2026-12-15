---
title: "Evaluating namespace-uri-for-prefix on concrete sequences in Java"
description: "Start with fn:boolean(fn:namespace-uri-for-prefix('', <a />)) on Java 17. Saxon-HE 12.5 returns these item counts in order — 1, 0. There’s an empty seat here. Resist filling it with an empty string."
pubDate: 2026-03-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 fn:boolean(fn:namespace-uri-for-prefix('', <a />)) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、0 项。这组结果有个空座，别给它填上空字符串。"
---

The first query is `fn:boolean(fn:namespace-uri-for-prefix('', <a />))`.

Read the `items` lines first. The item counts, in order, are 1 and 0. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:boolean(fn:namespace-uri-for-prefix('', <a />))",
            "fn:namespace-uri-for-prefix((), <e/>)"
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
  xs:boolean = [false]
items = 0
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/namespace-uri-for-prefix.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/namespace-uri-for-prefix.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating function-arity on concrete sequences in Java](/blog/java-xquery-fn-function-arity/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

`fn:namespace-uri-for-prefix((), <e/>)` returns the empty sequence. The crucial line is `items = 0`. An empty string would still take Java through the loop once. This result skips the loop entirely.

## A question to consider

Consider the group that starts with `fn:boolean(fn:namespace-uri-for-prefix('', <a />))`. If query 2 returned `("")` instead, what would `count` and `exists` report? Can the caller preserve that distinction?
