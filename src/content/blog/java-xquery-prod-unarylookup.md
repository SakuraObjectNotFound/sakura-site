---
title: "Evaluating UnaryLookup on concrete sequences in Java"
description: "There’s an empty seat here. Resist filling it with an empty string. Start with (map{1:1, 2:2, 3:3},  map{1:2, 2:3, 3:4})[exists(?())] on Java 17. Saxon-HE 12.5 returns these item counts in order — 0, 3, 1."
pubDate: 2026-05-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "这组结果有个空座，别给它填上空字符串。从 (map{1:1, 2:2, 3:3},  map{1:2, 2:3, 3:4})[exists(?())] 开始，Saxon-HE 12.5 在 Java 17 上依次返回 0、3、1 项。"
---

The first query is `(map{1:1, 2:2, 3:3},  map{1:2, 2:3, 3:4})[exists(?())]`.

Read the `items` lines first. The item counts, in order, are 0, 3 and 1. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(map{1:1, 2:2, 3:3},  map{1:2, 2:3, 3:4})[exists(?())]",
            "[['a', 'b', 'c'], ['b', 'c', 'd'], ['e', 'f', 'b']]!?*!?1",
            "(map{1.1:1, 2.2:2, 3.3:3},  map{1.1:2, 2.2:3, 3.3:4})[?(2.2) = 3]?(3.3)"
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
items = 3
  xs:string = [a]
  xs:string = [b]
  xs:string = [e]
items = 1
  xs:integer = [4]
```

Track the current sequence and the action applied to each item. Filtering or expansion can change positions. Inspect the sequence immediately before and after that step.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/UnaryLookup.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/UnaryLookup.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating GeneralComp.le on concrete sequences in Java](/blog/java-xquery-prod-generalcomp-le/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`(map{1:1, 2:2, 3:3},  map{1:2, 2:3, 3:4})[exists(?())]` returns the empty sequence. The crucial line is `items = 0`. An empty string would still take Java through the loop once. This result skips the loop entirely.

## A question to consider

Consider the group that starts with `(map{1:1, 2:2, 3:3},  map{1:2, 2:3, 3:4})[exists(?())]`. If query 1 returned `("")` instead, what would `count` and `exists` report? Can the caller preserve that distinction?
