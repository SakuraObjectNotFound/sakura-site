---
title: "Evaluating AxisStep.ancestor on concrete sequences in Java"
description: "Items line up at the exit. Which round needs extra chairs? Start with 1, attribute name {\"content\"}/ancestor::node(), 1 on Java 17. Saxon-HE 12.5 returns these item counts in order — 2, 4, 1."
pubDate: 2026-08-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "条目排着队出来，哪一轮得加凳子？从 1, attribute name {\"content\"}/ancestor::node(), 1 开始，Saxon-HE 12.5 在 Java 17 上依次返回 2、4、1 项。"
---

The first query is `1, attribute name {"content"}/ancestor::node(), 1`.

Read the `items` lines first. The item counts, in order, are 2, 4 and 1. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "1, attribute name {\"content\"}/ancestor::node(), 1",
            "<a> <b c=\"\"> <c/> </b> <d/> </a>//count(ancestor::*)",
            "count(<a> <b c=\"\"> <c/> </b> <d/> </a>/b/c/(ancestor::*))"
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
items = 4
  xs:integer = [0]
  xs:integer = [1]
  xs:integer = [2]
  xs:integer = [1]
items = 1
  xs:integer = [2]
```

Track the current sequence and the action applied to each item. Filtering or expansion can change positions. Inspect the sequence immediately before and after that step.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/AxisStep.ancestor.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/AxisStep.ancestor.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating QuantifiedExpr on concrete sequences in Java](/blog/java-xquery-prod-quantifiedexpr/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

A caller taking only the first item from `1, attribute name {"content"}/ancestor::node(), 1` would keep `1`. This run produced 2 items and ended with `1`. An assertion on the first value alone could let 1 missing items go unnoticed.

## A question to consider

Consider the group that starts with `1, attribute name {"content"}/ancestor::node(), 1`. How would you test all 2 items in result 1 for both omissions and changes in order?
