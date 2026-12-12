---
title: "Evaluating index-of on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine index-of. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-02-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 查出值出现的位置。本例并排记录每次查询返回的条目数量和内容，跟踪 index-of 在不同输入上的结果。"
---

The first query is `index-of(exactly-one((1 to 10)[. div 5 = 1]),5)`.

Read the `items` lines first. The item counts, in order, are 1, 2 and 1. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "index-of(exactly-one((1 to 10)[. div 5 = 1]),5)",
            "index-of((1 to 10,(1 to 10)[. mod 2 = 0]),4)",
            "boolean(index-of((1 to 10)[. mod 2 = 0],4))"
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
  xs:integer = [1]
items = 2
  xs:integer = [4]
  xs:integer = [12]
items = 1
  xs:boolean = [true]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/index-of.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/index-of.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating days-from-duration on concrete sequences in Java](/blog/java-xquery-fn-days-from-duration/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

A caller taking only the first item from `index-of((1 to 10,(1 to 10)[. mod 2 = 0]),4)` would keep `4`. This run produced 2 items and ended with `12`. An assertion on the first value alone could let 1 missing items go unnoticed.

## A question to consider

Consider the group that starts with `index-of(exactly-one((1 to 10)[. div 5 = 1]),5)`. How would you test all 2 items in result 2 for both omissions and changes in order?
