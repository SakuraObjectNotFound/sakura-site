---
title: "Evaluating codepoint-equal on concrete sequences in Java"
description: "Blank on screen? Let Saxon count before you decide. Start with fn:codepoint-equal(fn:string(1),fn:string(1)) on Java 17. Saxon-HE 12.5 returns these item counts in order — 1, 1, 0."
pubDate: 2026-06-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "表格里都像空白，先让 Saxon 数数再说。从 fn:codepoint-equal(fn:string(1),fn:string(1)) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、0 项。"
---

The first query is `fn:codepoint-equal(fn:string(1),fn:string(1))`.

Read the `items` lines first. The item counts, in order, are 1, 1 and 0. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:codepoint-equal(fn:string(1),fn:string(1))",
            "fn:codepoint-equal(\"aa\",fn:upper-case(\"aa\"))",
            "fn:codepoint-equal(\"abc\",())"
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
  xs:boolean = [false]
items = 0
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/codepoint-equal.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/codepoint-equal.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating substring-before on concrete sequences in Java](/blog/java-xquery-fn-substring-before/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`fn:codepoint-equal("abc",())` returns the empty sequence. The crucial line is `items = 0`. An empty string would still take Java through the loop once. This result skips the loop entirely.

## A question to consider

Consider the group that starts with `fn:codepoint-equal(fn:string(1),fn:string(1))`. If query 3 returned `("")` instead, what would `count` and `exists` report? Can the caller preserve that distinction?
