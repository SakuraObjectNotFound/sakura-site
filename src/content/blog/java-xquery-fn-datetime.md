---
title: "Evaluating dateTime on concrete sequences in Java"
description: "Start with empty(dateTime(xs:date(\"2004-03-04\"), ())). Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:integer → xs:dateTime. A tie on count. Values and types get the tiebreaker."
pubDate: 2026-02-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 empty(dateTime(xs:date(\"2004-03-04\"), ())) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:integer → xs:dateTime。数量打成平手，内容和类型还得加赛。"
---

The first query is `empty(dateTime(xs:date("2004-03-04"), ()))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "empty(dateTime(xs:date(\"2004-03-04\"), ()))",
            "fn:count(fn:dateTime((), xs:time(\"23:00:00+10:00\")))",
            "fn:dateTime(xs:date(\"1999-12-31\"), xs:time(\"12:00:00\"))"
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
  xs:integer = [0]
items = 1
  xs:dateTime = [1999-12-31T12:00:00]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/dateTime.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/dateTime.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating contains-token on concrete sequences in Java](/blog/java-xquery-fn-contains-token/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`empty(dateTime(xs:date("2004-03-04"), ()))` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:integer` returned by `fn:count(fn:dateTime((), xs:time("23:00:00+10:00")))`?
