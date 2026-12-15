---
title: "Evaluating remove on concrete sequences in Java"
description: "Items line up at the exit. Which round needs extra chairs? Start with fn:remove( (xs:float(\"1.01\"), xs:string(\"a\")), 2) on Java 17. Saxon-HE 12.5 returns these item counts in order — 1, 1, 2."
pubDate: 2026-08-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "条目排着队出来，哪一轮得加凳子？从 fn:remove( (xs:float(\"1.01\"), xs:string(\"a\")), 2) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、2 项。"
---

The first query is `fn:remove( (xs:float("1.01"), xs:string("a")), 2)`.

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
            "fn:remove( (xs:float(\"1.01\"), xs:string(\"a\")), 2)",
            "fn:remove( (xs:integer(\"100\"), xs:string(\"abc\")), 1)",
            "fn:remove ( (xs:string(\"xyz\"), (), (), \"a\" , \"b\"), 2)"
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
  xs:float = [1.01]
items = 1
  xs:string = [abc]
items = 2
  xs:string = [xyz]
  xs:string = [b]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/remove.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/remove.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating seconds-from-dateTime on concrete sequences in Java](/blog/java-xquery-fn-seconds-from-datetime/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

A caller taking only the first item from `fn:remove ( (xs:string("xyz"), (), (), "a" , "b"), 2)` would keep `xyz`. This run produced 2 items and ended with `b`. An assertion on the first value alone could let 1 missing items go unnoticed.

## A question to consider

Consider the group that starts with `fn:remove( (xs:float("1.01"), xs:string("a")), 2)`. How would you test all 2 items in result 3 for both omissions and changes in order?
