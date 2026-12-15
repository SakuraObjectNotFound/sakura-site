---
title: "Evaluating count on concrete sequences in Java"
description: "The counts look like copy and paste. Open the results before deciding. Start with count( (((), (), ()), (), (), (), ()) ) eq 0. Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:integer → xs:integer."
pubDate: 2026-11-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "单看数量像复制粘贴，展开内容再判断。从 count( (((), (), ()), (), (), (), ()) ) eq 0 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:integer → xs:integer。"
---

The first query is `count( (((), (), ()), (), (), (), ()) ) eq 0`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "count( (((), (), ()), (), (), (), ()) ) eq 0",
            "fn:count((xs:nonPositiveInteger(\"0\")))",
            "count((for $x in 1 to 10 return $x * $x)[position() < 3])"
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
  xs:integer = [1]
items = 1
  xs:integer = [2]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/count.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/count.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating sum on concrete sequences in Java](/blog/java-xquery-fn-sum/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`count( (((), (), ()), (), (), (), ()) ) eq 0` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:integer` returned by `fn:count((xs:nonPositiveInteger("0")))`?
