---
title: "Evaluating Lookup on concrete sequences in Java"
description: "How many pockets will these results need? Start with fn:data([['A', 'B', 'C'], ['D', 'E'], []]?*?*) on Java 17. Saxon-HE 12.5 returns these item counts in order — 5, 2, 1."
pubDate: 2026-05-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "结果到底要用几只口袋装？从 fn:data([['A', 'B', 'C'], ['D', 'E'], []]?*?*) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 5、2、1 项。"
---

The first query is `fn:data([['A', 'B', 'C'], ['D', 'E'], []]?*?*)`.

Read the `items` lines first. The item counts, in order, are 5, 2 and 1. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:data([['A', 'B', 'C'], ['D', 'E'], []]?*?*)",
            "let $i := 1 return (['a', 'b'], ['c', 'd'])?($i)",
            "let $d := function($x) {$x?2} return $d([12, 13])"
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
items = 5
  xs:string = [A]
  xs:string = [B]
  xs:string = [C]
  xs:string = [D]
  xs:string = [E]
items = 2
  xs:string = [a]
  xs:string = [c]
items = 1
  xs:integer = [13]
```

Track the current sequence and the action applied to each item. Filtering or expansion can change positions. Inspect the sequence immediately before and after that step.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/Lookup.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/Lookup.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating NameTest on concrete sequences in Java](/blog/java-xquery-prod-nametest/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

A caller taking only the first item from `fn:data([['A', 'B', 'C'], ['D', 'E'], []]?*?*)` would keep `A`. This run produced 5 items and ended with `E`. An assertion on the first value alone could let 4 missing items go unnoticed.

## A question to consider

Consider the group that starts with `fn:data([['A', 'B', 'C'], ['D', 'E'], []]?*?*)`. How would you test all 5 items in result 1 for both omissions and changes in order?
