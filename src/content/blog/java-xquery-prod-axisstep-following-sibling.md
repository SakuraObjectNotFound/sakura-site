---
title: "Evaluating AxisStep.following-sibling on concrete sequences in Java"
description: "Blank on screen? Let Saxon count before you decide. Start with 1, <root> <child/> </root>/following-sibling::node(), 1 on Java 17. Saxon-HE 12.5 returns these item counts in order — 2, 1, 0."
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "表格里都像空白，先让 Saxon 数数再说。从 1, <root> <child/> </root>/following-sibling::node(), 1 开始，Saxon-HE 12.5 在 Java 17 上依次返回 2、1、0 项。"
---

The first query is `1, <root> <child/> </root>/following-sibling::node(), 1`.

Read the `items` lines first. The item counts, in order, are 2, 1 and 0. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "1, <root> <child/> </root>/following-sibling::node(), 1",
            "count(<root> <child/> </root>/following-sibling::node())",
            "<foo a='1' b='2' c='3'> <bar>4</bar> <bar>5</bar> <bar>6</bar> </foo>/@a/following-sibling::node()"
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
items = 2
  xs:integer = [1]
  xs:integer = [1]
items = 1
  xs:integer = [0]
items = 0
```

Track the current sequence and the action applied to each item. Filtering or expansion can change positions. Inspect the sequence immediately before and after that step.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/AxisStep.following-sibling.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/AxisStep.following-sibling.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating ArrayTest on concrete sequences in Java](/blog/java-xquery-prod-arraytest/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`<foo a='1' b='2' c='3'> <bar>4</bar> <bar>5</bar> <bar>6</bar> </foo>/@a/following-sibling::node()` returns the empty sequence. The crucial line is `items = 0`. An empty string would still take Java through the loop once. This result skips the loop entirely.

## A question to consider

Consider the group that starts with `1, <root> <child/> </root>/following-sibling::node(), 1`. If query 3 returned `("")` instead, what would `count` and `exists` report? Can the caller preserve that distinction?
