---
title: "Evaluating exactly-one on concrete sequences in Java"
description: "The counts finish level. Bring on the values. Start with boolean( exactly-one( remove( (<a/>, 1), 1 ) ) ). Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:nonNegativeInteger → xs:unsignedShort."
pubDate: 2026-06-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "数量这一关没分出胜负。让返回值上台。从 boolean( exactly-one( remove( (<a/>, 1), 1 ) ) ) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:nonNegativeInteger → xs:unsignedShort。"
---

The first query is `boolean( exactly-one( remove( (<a/>, 1), 1 ) ) )`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "boolean( exactly-one( remove( (<a/>, 1), 1 ) ) )",
            "fn:exactly-one(xs:nonNegativeInteger(\"0\"))",
            "fn:exactly-one(xs:unsignedShort(\"65535\"))"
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
  xs:nonNegativeInteger = [0]
items = 1
  xs:unsignedShort = [65535]
```

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/exactly-one.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/exactly-one.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating codepoint-equal on concrete sequences in Java](/blog/java-xquery-fn-codepoint-equal/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`boolean( exactly-one( remove( (<a/>, 1), 1 ) ) )` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:nonNegativeInteger`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:nonNegativeInteger` returned by `fn:exactly-one(xs:nonNegativeInteger("0"))`?
