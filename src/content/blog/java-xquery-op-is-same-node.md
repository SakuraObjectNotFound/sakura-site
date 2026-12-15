---
title: "Evaluating is-same-node on concrete sequences in Java"
description: "Start with declare variable $var := <elem/>; $var is $var on Java 17. Saxon-HE 12.5 returns these item counts in order — 1, 1, 2. Take only the first item. Which round leaves something behind?"
pubDate: 2026-03-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 declare variable $var := <elem/>; $var is $var 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、2 项。只拿第一项就走，哪一轮会落下东西？"
---

The first query is `declare variable $var := <elem/>; $var is $var`.

Read the `items` lines first. The item counts, in order, are 1, 1 and 2. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "declare variable $var := <elem/>; $var is $var",
            "declare variable $var := <elem/>; <a>{$var}</a>/elem[1] is $var",
            "declare variable $e := attribute name {()}; $e is $e, <is/> is <is/>"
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
  xs:boolean = [false]
items = 2
  xs:boolean = [true]
  xs:boolean = [false]
```

Nodes carry identity and document position. Two nodes that print the same text can come from different constructions. Track their origin when testing set membership or order.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/is-same-node.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/is-same-node.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating numeric-add on concrete sequences in Java](/blog/java-xquery-op-numeric-add/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

A caller taking only the first item from `declare variable $e := attribute name {()}; $e is $e, <is/> is <is/>` would keep `true`. This run produced 2 items and ended with `false`. An assertion on the first value alone could let 1 missing items go unnoticed.

## A question to consider

Consider the group that starts with `declare variable $var := <elem/>; $var is $var`. How would you test all 2 items in result 3 for both omissions and changes in order?
