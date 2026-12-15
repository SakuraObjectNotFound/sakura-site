---
title: "Evaluating tail on concrete sequences in Java"
description: "Items line up at the exit. Which round needs extra chairs? Start with tail((\"a\", \"b\", \"c\")) on Java 17. Saxon-HE 12.5 returns these item counts in order — 2, 1, 3."
pubDate: 2026-10-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "条目排着队出来，哪一轮得加凳子？从 tail((\"a\", \"b\", \"c\")) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 2、1、3 项。"
---

The first query is `tail(("a", "b", "c"))`.

Read the `items` lines first. The item counts, in order, are 2, 1 and 3. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "tail((\"a\", \"b\", \"c\"))",
            "count(tail(\"a\"))",
            "tail(12 to 15)"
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
  xs:string = [b]
  xs:string = [c]
items = 1
  xs:integer = [0]
items = 3
  xs:integer = [13]
  xs:integer = [14]
  xs:integer = [15]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/tail.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/tail.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating translate on concrete sequences in Java](/blog/java-xquery-fn-translate/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

A caller taking only the first item from `tail(("a", "b", "c"))` would keep `b`. This run produced 2 items and ended with `c`. An assertion on the first value alone could let 1 missing items go unnoticed.

## A question to consider

Consider the group that starts with `tail(("a", "b", "c"))`. How would you test all 2 items in result 1 for both omissions and changes in order?
