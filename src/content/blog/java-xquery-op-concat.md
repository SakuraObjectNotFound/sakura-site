---
title: "Evaluating concat on concrete sequences in Java (Java)"
description: "The counts finish level. Bring on the values. Start with (xs:unsignedLong(\"0\") || xs:unsignedLong(\"0\")). Saxon-HE 12.5 returns one item per query with these values in order — \"00\" → \"ABCDH\" → \"0-3.4028235E38\"."
pubDate: 2026-04-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "数量这一关没分出胜负。让返回值上台。从 (xs:unsignedLong(\"0\") || xs:unsignedLong(\"0\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"00\" → \"ABCDH\" → \"0-3.4028235E38\"。"
---

The first query is `(xs:unsignedLong("0") || xs:unsignedLong("0"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(xs:unsignedLong(\"0\") || xs:unsignedLong(\"0\"))",
            "(fn:upper-case(\"Abc\") || fn:upper-case(\"DH\"))",
            "(xs:float(\"0\") || xs:float(\"-3.4028235E38\"))"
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
  xs:string = [00]
items = 1
  xs:string = [ABCDH]
items = 1
  xs:string = [0-3.4028235E38]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/concat.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/concat.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating subtract-yearMonthDuration-from-dateTime on concrete sequences in Java](/blog/java-xquery-op-subtract-yearmonthduration-from-datetime/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`(xs:unsignedLong("0") || xs:unsignedLong("0"))` returns a string. Its value `00` contains 2 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `00`? Try the comparison again with an empty string.
