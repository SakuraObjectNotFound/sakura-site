---
title: "Evaluating bang on concrete sequences in Java"
description: "Same number of seats filled. Check the names each round. Start with (\"red\", \"blue\", \"green\")!(position() = last()) on Java 17. Saxon-HE 12.5 returns these item counts in order — 3, 3, 3."
pubDate: 2026-08-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "座位都坐满了，看看每轮坐的是谁。从 (\"red\", \"blue\", \"green\")!(position() = last()) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 3、3、3 项。"
---

The first query is `("red", "blue", "green")!(position() = last())`.

Read the `items` lines first. Each query returns 3 items. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(\"red\", \"blue\", \"green\")!(position() = last())",
            "(\"red\", \"blue\", \"green\") ! string-length() ! (.+1)",
            "(\"red\", \"blue\", \"green\")!string-length()"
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
items = 3
  xs:boolean = [false]
  xs:boolean = [false]
  xs:boolean = [true]
items = 3
  xs:integer = [4]
  xs:integer = [5]
  xs:integer = [6]
items = 3
  xs:integer = [3]
  xs:integer = [4]
  xs:integer = [5]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/bang.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/bang.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating hexBinary-greater-than on concrete sequences in Java](/blog/java-xquery-op-hexbinary-greater-than/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

A caller taking only the first item from `("red", "blue", "green")!(position() = last())` would keep `false`. This run produced 3 items and ended with `true`. An assertion on the first value alone could let 2 missing items go unnoticed.

## A question to consider

Consider the group that starts with `("red", "blue", "green")!(position() = last())`. How would you test all 3 items in result 1 for both omissions and changes in order?
