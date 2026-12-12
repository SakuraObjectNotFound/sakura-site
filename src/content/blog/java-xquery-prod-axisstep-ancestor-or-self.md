---
title: "Evaluating AxisStep.ancestor-or-self on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine AxisStep.ancestor-or-self. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-04-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 沿 XML 树选择节点。本例并排记录每次查询返回的条目数量和内容，跟踪 AxisStep.ancestor-or-self 在不同输入上的结果。"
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
