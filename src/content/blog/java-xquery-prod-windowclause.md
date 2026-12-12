---
title: "Evaluating WindowClause on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine WindowClause. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-07-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 为连续记录划分窗口。本例并排记录每次查询返回的条目数量和内容，跟踪 WindowClause 在不同输入上的结果。"
---

The first query is `for sliding window $w in (1, 2, 3, 4) start at $s when fn:true() end at $e when $e - $s eq 1 return $w`.

Read the `items` lines first. The item counts, in order, are 7 and 6. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "for sliding window $w in (1, 2, 3, 4) \n      start at $s when fn:true()\n      end at $e when $e - $s eq 1\n      return $w",
            "for sliding window $w in (1, 2, 3, 4) \n      start at $s when fn:true()\n      only end at $e when $e - $s eq 1\n      return $w"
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
items = 7
  xs:integer = [1]
  xs:integer = [2]
  xs:integer = [2]
  xs:integer = [3]
  xs:integer = [3]
  xs:integer = [4]
  xs:integer = [4]
items = 6
  xs:integer = [1]
  xs:integer = [2]
  xs:integer = [2]
  xs:integer = [3]
  xs:integer = [3]
  xs:integer = [4]
```

Track the current sequence and the action applied to each item. Filtering or expansion can change positions. Inspect the sequence immediately before and after that step.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/WindowClause.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/WindowClause.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating StepExpr on concrete sequences in Java](/blog/java-xquery-prod-stepexpr/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

A caller taking only the first item from `for sliding window $w in (1, 2, 3, 4) start at $s when fn:true() end at $e when $e - $s eq 1 return $w` would keep `1`. This run produced 7 items and ended with `4`. An assertion on the first value alone could let 6 missing items go unnoticed.

## A question to consider

Consider the group that starts with `for sliding window $w in (1, 2, 3, 4) start at $s when fn:true() end at $e when $e - $s eq 1 return $w`. How would you test all 7 items in result 1 for both omissions and changes in order?
