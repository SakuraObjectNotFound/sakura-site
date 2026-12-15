---
title: "Evaluating numeric-greater-than on concrete sequences in Java"
description: "A dead heat on numbers. Time for an identity check. Start with xs:unsignedShort(\"0\") gt xs:unsignedShort(\"0\"). Saxon-HE 12.5 returns one item per query with these values in order — \"false\" → \"true\"."
pubDate: 2026-09-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "每轮一样多，下一步该查条目的身份证了。从 xs:unsignedShort(\"0\") gt xs:unsignedShort(\"0\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"false\" → \"true\"。"
---

The first query is `xs:unsignedShort("0") gt xs:unsignedShort("0")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:unsignedShort(\"0\") gt xs:unsignedShort(\"0\")",
            "xs:unsignedShort(\"65535\") gt xs:unsignedShort(\"0\")"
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
  xs:boolean = [false]
items = 1
  xs:boolean = [true]
```

Identify the operand types and comparison operator in each expression. A general comparison looks for a matching pair across sequences. A value comparison takes at most one atomic value per operand. Include type and cardinality in a regression test name.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/numeric-greater-than.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/numeric-greater-than.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating add-yearMonthDurations on concrete sequences in Java](/blog/java-xquery-op-add-yearmonthdurations/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`xs:unsignedShort("0") gt xs:unsignedShort("0")` gives Java the boolean `false`. I would also assert the item type, `xs:boolean`. Passing the string `"false"` to `fn:boolean` gives `true` because the string has five characters.

## A question to consider

`xs:unsignedShort("0") gt xs:unsignedShort("0")` returned `false`. After a text round trip, would an `xs:boolean` cast and a call to `fn:boolean` both recover that value? Try the opposite value as well.
