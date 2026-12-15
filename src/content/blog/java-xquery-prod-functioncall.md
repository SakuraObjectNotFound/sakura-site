---
title: "Evaluating FunctionCall on concrete sequences in Java"
description: "Characters can fool the eye. An item count of zero tells its own tale. Start with let $f := function($x) {} return $f(2) on Java 17. Saxon-HE 12.5 returns these item counts in order — 0, 1, 1."
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "盯着字符容易看走眼，条目数为零可有讲究。从 let $f := function($x) {} return $f(2) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 0、1、1 项。"
---

The first query is `let $f := function($x) {} return $f(2)`.

Read the `items` lines first. The item counts, in order, are 0, 1 and 1. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "let $f := function($x) {}\n         return $f(2)",
            "string-join((<a>X</a>, <a>Y</a>, <a>Z</a>), '')",
            "generate-id(<a/>) castable as xs:NCName"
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
items = 0
items = 1
  xs:string = [XYZ]
items = 1
  xs:boolean = [true]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/FunctionCall.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/FunctionCall.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating Predicate on concrete sequences in Java](/blog/java-xquery-prod-predicate/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`let $f := function($x) {} return $f(2)` returns the empty sequence. The crucial line is `items = 0`. An empty string would still take Java through the loop once. This result skips the loop entirely.

## A question to consider

Consider the group that starts with `let $f := function($x) {} return $f(2)`. If query 1 returned `("")` instead, what would `count` and `exists` report? Can the caller preserve that distinction?
