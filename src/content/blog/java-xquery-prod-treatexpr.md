---
title: "Evaluating TreatExpr on concrete sequences in Java"
description: "Start with (remove((5, 1e0), 2) treat as xs:integer) eq 5 on Java 17. Saxon-HE 12.5 returns these item counts in order — 1, 1, 5. The queue of results keeps changing length."
pubDate: 2026-10-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 (remove((5, 1e0), 2) treat as xs:integer) eq 5 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、5 项。同一组实验，返回队伍忽长忽短。"
---

The first query is `(remove((5, 1e0), 2) treat as xs:integer) eq 5`.

Read the `items` lines first. The item counts, in order, are 1, 1 and 5. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(remove((5, 1e0), 2) treat as xs:integer) eq 5",
            "count((1 to 10)[. mod 2 = 0] treat as xs:integer+)",
            "(1 to 10)[. mod 2 = 0] treat as xs:integer*"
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
  xs:integer = [5]
items = 5
  xs:integer = [2]
  xs:integer = [4]
  xs:integer = [6]
  xs:integer = [8]
  xs:integer = [10]
```

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/TreatExpr.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/TreatExpr.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating ValueComp on concrete sequences in Java](/blog/java-xquery-prod-valuecomp/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

A caller taking only the first item from `(1 to 10)[. mod 2 = 0] treat as xs:integer*` would keep `2`. This run produced 5 items and ended with `10`. An assertion on the first value alone could let 4 missing items go unnoticed.

## A question to consider

Consider the group that starts with `(remove((5, 1e0), 2) treat as xs:integer) eq 5`. How would you test all 5 items in result 3 for both omissions and changes in order?
