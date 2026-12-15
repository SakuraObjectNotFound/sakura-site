---
title: "Evaluating subsequence on concrete sequences in Java"
description: "How many pockets will these results need? Start with count(subsequence((1, 2, 3, \"four\"), 2, 2)) eq 2 on Java 17. Saxon-HE 12.5 returns these item counts in order — 1, 3, 5."
pubDate: 2026-07-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "结果到底要用几只口袋装？从 count(subsequence((1, 2, 3, \"four\"), 2, 2)) eq 2 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、3、5 项。"
---

The first query is `count(subsequence((1, 2, 3, "four"), 2, 2)) eq 2`.

Read the `items` lines first. The item counts, in order, are 1, 3 and 5. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "count(subsequence((1, 2, 3, \"four\"), 2, 2)) eq 2",
            "fn:subsequence( (\"a\", (), (), \"b\", \"c\"), 1, 3)",
            "subsequence(for $x in (1 to 100) return -$x, 3, 5)"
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
items = 3
  xs:string = [a]
  xs:string = [b]
  xs:string = [c]
items = 5
  xs:integer = [-3]
  xs:integer = [-4]
  xs:integer = [-5]
  xs:integer = [-6]
  xs:integer = [-7]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/subsequence.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/subsequence.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating data on concrete sequences in Java](/blog/java-xquery-fn-data/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

A caller taking only the first item from `fn:subsequence( ("a", (), (), "b", "c"), 1, 3)` would keep `a`. This run produced 3 items and ended with `c`. An assertion on the first value alone could let 2 missing items go unnoticed.

## A question to consider

Consider the group that starts with `count(subsequence((1, 2, 3, "four"), 2, 2)) eq 2`. How would you test all 3 items in result 2 for both omissions and changes in order?
