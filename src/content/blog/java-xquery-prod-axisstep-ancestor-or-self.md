---
title: "Evaluating AxisStep.ancestor-or-self on concrete sequences in Java"
description: "How many pockets will these results need? Start with <a> <b c=\"\"> <c/> </b> <d/> </a>//count(ancestor-or-self::*) on Java 17. Saxon-HE 12.5 returns these item counts in order — 4, 1, 3."
pubDate: 2026-04-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "结果到底要用几只口袋装？从 <a> <b c=\"\"> <c/> </b> <d/> </a>//count(ancestor-or-self::*) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 4、1、3 项。"
---

The first query is `<a> <b c=""> <c/> </b> <d/> </a>//count(ancestor-or-self::*)`.

Read the `items` lines first. The item counts, in order, are 4, 1 and 3. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "<a> <b c=\"\"> <c/> </b> <d/> </a>//count(ancestor-or-self::*)",
            "count(<a> <b c=\"\"> <c/> </b> <d/> </a>/b/c/(ancestor-or-self::*))",
            "1, (attribute name {\"content\"}/ancestor-or-self::node() instance of attribute(name)), 1"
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
items = 4
  xs:integer = [1]
  xs:integer = [2]
  xs:integer = [3]
  xs:integer = [2]
items = 1
  xs:integer = [3]
items = 3
  xs:integer = [1]
  xs:boolean = [true]
  xs:integer = [1]
```

Track the current sequence and the action applied to each item. Filtering or expansion can change positions. Inspect the sequence immediately before and after that step.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/AxisStep.ancestor-or-self.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/AxisStep.ancestor-or-self.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating LetClause on concrete sequences in Java](/blog/java-xquery-prod-letclause/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

A caller taking only the first item from `<a> <b c=""> <c/> </b> <d/> </a>//count(ancestor-or-self::*)` would keep `1`. This run produced 4 items and ended with `2`. An assertion on the first value alone could let 3 missing items go unnoticed.

## A question to consider

Consider the group that starts with `<a> <b c=""> <c/> </b> <d/> </a>//count(ancestor-or-self::*)`. How would you test all 4 items in result 1 for both omissions and changes in order?
