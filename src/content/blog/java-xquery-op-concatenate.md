---
title: "Evaluating concatenate on concrete sequences in Java"
description: "Items line up at the exit. Which round needs extra chairs? Start with (xs:date(\"2004-12-25Z\"),xs:date(\"2004-12-26Z\")) on Java 17. Saxon-HE 12.5 returns these item counts in order — 2, 3, 1."
pubDate: 2026-07-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "条目排着队出来，哪一轮得加凳子？从 (xs:date(\"2004-12-25Z\"),xs:date(\"2004-12-26Z\")) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 2、3、1 项。"
---

The first query is `(xs:date("2004-12-25Z"),xs:date("2004-12-26Z"))`.

Read the `items` lines first. The item counts, in order, are 2, 3 and 1. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(xs:date(\"2004-12-25Z\"),xs:date(\"2004-12-26Z\"))",
            "(xs:boolean(fn:true()), fn:false(), fn:true())",
            "xs:dateTime(\"1972-12-31T00:00:00Z\") , (())"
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
  xs:date = [2004-12-25Z]
  xs:date = [2004-12-26Z]
items = 3
  xs:boolean = [true]
  xs:boolean = [false]
  xs:boolean = [true]
items = 1
  xs:dateTime = [1972-12-31T00:00:00Z]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/concatenate.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/concatenate.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating yearMonthDuration-less-than on concrete sequences in Java](/blog/java-xquery-op-yearmonthduration-less-than/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

A caller taking only the first item from `(xs:date("2004-12-25Z"),xs:date("2004-12-26Z"))` would keep `2004-12-25Z`. This run produced 2 items and ended with `2004-12-26Z`. An assertion on the first value alone could let 1 missing items go unnoticed.

## A question to consider

Consider the group that starts with `(xs:date("2004-12-25Z"),xs:date("2004-12-26Z"))`. How would you test all 2 items in result 1 for both omissions and changes in order?
