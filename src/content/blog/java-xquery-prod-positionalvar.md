---
title: "Evaluating PositionalVar on concrete sequences in Java"
description: "How many pockets will these results need? Start with for $i at $p in remove((1, 2, 3), 10) return $p on Java 17. Saxon-HE 12.5 returns these item counts in order — 3, 1, 8."
pubDate: 2026-07-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "结果到底要用几只口袋装？从 for $i at $p in remove((1, 2, 3), 10) return $p 开始，Saxon-HE 12.5 在 Java 17 上依次返回 3、1、8 项。"
---

The first query is `for $i at $p in remove((1, 2, 3), 10) return $p`.

Read the `items` lines first. The item counts, in order, are 3, 1 and 8. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "for $i at $p in remove((1, 2, 3), 10) return $p",
            "deep-equal((1, 2, 3), for $i at $p in (1, 2, 3) return $p)",
            "for $i at $pos in (3 to 6) let $let := $pos + 1 return ($let, $let - 1)"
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
items = 3
  xs:integer = [1]
  xs:integer = [2]
  xs:integer = [3]
items = 1
  xs:boolean = [true]
items = 8
  xs:integer = [2]
  xs:integer = [1]
  xs:integer = [3]
  xs:integer = [2]
  xs:integer = [4]
  xs:integer = [3]
  xs:integer = [5]
  xs:integer = [4]
```

Track the current sequence and the action applied to each item. Filtering or expansion can change positions. Inspect the sequence immediately before and after that step.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/PositionalVar.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/PositionalVar.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating ArrowPostfix on concrete sequences in Java](/blog/java-xquery-prod-arrowpostfix/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

A caller taking only the first item from `for $i at $p in remove((1, 2, 3), 10) return $p` would keep `1`. This run produced 3 items and ended with `3`. An assertion on the first value alone could let 2 missing items go unnoticed.

## A question to consider

Consider the group that starts with `for $i at $p in remove((1, 2, 3), 10) return $p`. How would you test all 3 items in result 1 for both omissions and changes in order?
