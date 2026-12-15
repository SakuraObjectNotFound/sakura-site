---
title: "Evaluating to on concrete sequences in Java"
description: "Start with deep-equal((-1, -2, -3, -4), reverse(-4 to -1)) on Java 17. Saxon-HE 12.5 returns these item counts in order — 1, 1, 3. How many pockets will these results need?"
pubDate: 2026-03-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 deep-equal((-1, -2, -3, -4), reverse(-4 to -1)) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、3 项。结果到底要用几只口袋装？"
---

The first query is `deep-equal((-1, -2, -3, -4), reverse(-4 to -1))`.

Read the `items` lines first. The item counts, in order, are 1, 1 and 3. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "deep-equal((-1, -2, -3, -4), reverse(-4 to -1))",
            "(remove((2.e0, 4), 1) treat as xs:integer to 4)",
            "let $x := <e>3</e> return 1 to $x"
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
  xs:integer = [4]
items = 3
  xs:integer = [1]
  xs:integer = [2]
  xs:integer = [3]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/to.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/to.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating dateTime-less-than on concrete sequences in Java](/blog/java-xquery-op-datetime-less-than/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

A caller taking only the first item from `let $x := <e>3</e> return 1 to $x` would keep `1`. This run produced 3 items and ended with `3`. An assertion on the first value alone could let 2 missing items go unnoticed.

## A question to consider

Consider the group that starts with `deep-equal((-1, -2, -3, -4), reverse(-4 to -1))`. How would you test all 3 items in result 3 for both omissions and changes in order?
