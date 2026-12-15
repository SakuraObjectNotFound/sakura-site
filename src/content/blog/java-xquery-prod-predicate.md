---
title: "Evaluating Predicate on concrete sequences in Java"
description: "How many pockets will these results need? Start with (0, 2, 4, 5)[1][1][1][true()][1][true()][1] eq 0 on Java 17. Saxon-HE 12.5 returns these item counts in order — 1, 1, 6."
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "结果到底要用几只口袋装？从 (0, 2, 4, 5)[1][1][1][true()][1][true()][1] eq 0 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、6 项。"
---

The first query is `(0, 2, 4, 5)[1][1][1][true()][1][true()][1] eq 0`.

Read the `items` lines first. The item counts, in order, are 1, 1 and 6. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(0, 2, 4, 5)[1][1][1][true()][1][true()][1] eq 0",
            "((1,2,3,4,5,6,7,8,9,10,11)[(xs:string(.) eq \"3\")])",
            "((1,2,3,4,5,6,7,8,9,10,11)[. gt 1][. gt 5])"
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
  xs:integer = [3]
items = 6
  xs:integer = [6]
  xs:integer = [7]
  xs:integer = [8]
  xs:integer = [9]
  xs:integer = [10]
  xs:integer = [11]
```

Track the current sequence and the action applied to each item. Filtering or expansion can change positions. Inspect the sequence immediately before and after that step.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/Predicate.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/Predicate.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating CastExpr.derived on concrete sequences in Java](/blog/java-xquery-prod-castexpr-derived/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

A caller taking only the first item from `((1,2,3,4,5,6,7,8,9,10,11)[. gt 1][. gt 5])` would keep `6`. This run produced 6 items and ended with `11`. An assertion on the first value alone could let 5 missing items go unnoticed.

## A question to consider

Consider the group that starts with `(0, 2, 4, 5)[1][1][1][true()][1][true()][1] eq 0`. How would you test all 6 items in result 3 for both omissions and changes in order?
