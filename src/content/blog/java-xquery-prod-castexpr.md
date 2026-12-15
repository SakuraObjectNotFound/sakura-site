---
title: "Evaluating CastExpr on concrete sequences in Java"
description: "Same headcount. Can one type safely handle every result? Start with not(xs:float(\"3.4e5\") castable as xs:dateTime). Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:QName."
pubDate: 2026-05-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "同样的条目数，能放心用同一个类型接吗？从 not(xs:float(\"3.4e5\") castable as xs:dateTime) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:QName。"
---

The first query is `not(xs:float("3.4e5") castable as xs:dateTime)`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "not(xs:float(\"3.4e5\") castable as xs:dateTime)",
            "let $var := \"ABC\" return $var cast as xs:QName"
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
  xs:QName = [ABC]
```

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/CastExpr.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/CastExpr.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating Lookup on concrete sequences in Java](/blog/java-xquery-prod-lookup/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`not(xs:float("3.4e5") castable as xs:dateTime)` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:QName`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:QName` returned by `let $var := "ABC" return $var cast as xs:QName`?
