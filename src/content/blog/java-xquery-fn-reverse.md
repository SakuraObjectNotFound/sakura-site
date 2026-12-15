---
title: "Evaluating reverse on concrete sequences in Java"
description: "Take only the first item. Which round leaves something behind? Start with declare ordering unordered; reverse((1, 2)) on Java 17. Saxon-HE 12.5 returns these item counts in order — 2, 1, 1."
pubDate: 2026-02-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "只拿第一项就走，哪一轮会落下东西？从 declare ordering unordered; reverse((1, 2)) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 2、1、1 项。"
---

The first query is `declare ordering unordered; reverse((1, 2))`.

Read the `items` lines first. The item counts, in order, are 2, 1 and 1. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "declare ordering unordered; reverse((1, 2))",
            "fn:reverse((xs:nonNegativeInteger(\"0\")))",
            "fn:reverse((xs:unsignedShort(\"65535\")))"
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
items = 2
  xs:integer = [2]
  xs:integer = [1]
items = 1
  xs:nonNegativeInteger = [0]
items = 1
  xs:unsignedShort = [65535]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/reverse.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/reverse.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating dateTime on concrete sequences in Java](/blog/java-xquery-fn-datetime/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

A caller taking only the first item from `declare ordering unordered; reverse((1, 2))` would keep `2`. This run produced 2 items and ended with `1`. An assertion on the first value alone could let 1 missing items go unnoticed.

## A question to consider

Consider the group that starts with `declare ordering unordered; reverse((1, 2))`. How would you test all 2 items in result 1 for both omissions and changes in order?
