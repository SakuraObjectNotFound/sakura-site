---
title: "Evaluating local-name-from-QName on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine local-name-from-QName. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-06-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 提取限定名的本地部分。本例并排记录每次查询返回的条目数量和内容，跟踪 local-name-from-QName 在不同输入上的结果。"
---

The first query is `empty(local-name-from-QName( () ))`.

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
            "empty(local-name-from-QName( () ))",
            "fn:local-name-from-QName(((),()))"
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
items = 0
```

Identify whether the result is a node, an atomic value or a container before serializing. The string value drops part of its structure. Assert names, namespaces or children directly on the original result when those matter.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/local-name-from-QName.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/local-name-from-QName.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating upper-case on concrete sequences in Java](/blog/java-xquery-fn-upper-case/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`fn:local-name-from-QName(((),()))` returns the empty sequence. The crucial line is `items = 0`. An empty string would still take Java through the loop once. This result skips the loop entirely.

## A question to consider

Consider the group that starts with `empty(local-name-from-QName( () ))`. If query 2 returned `("")` instead, what would `count` and `exists` report? Can the caller preserve that distinction?
