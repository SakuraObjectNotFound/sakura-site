---
title: "Evaluating seconds-from-time on concrete sequences in Java"
description: "A dead heat on numbers. Time for an identity check. Start with seconds-from-time(xs:time(\"23:11:12.43\")) eq 12.43. Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:decimal → xs:decimal."
pubDate: 2026-10-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "每轮一样多，下一步该查条目的身份证了。从 seconds-from-time(xs:time(\"23:11:12.43\")) eq 12.43 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:decimal → xs:decimal。"
---

The first query is `seconds-from-time(xs:time("23:11:12.43")) eq 12.43`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "seconds-from-time(xs:time(\"23:11:12.43\")) eq 12.43",
            "fn:seconds-from-time(xs:time(\"13:20:10.5\"))",
            "-fn:seconds-from-time(xs:time(\"10:10:01Z\"))"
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
  xs:decimal = [10.5]
items = 1
  xs:decimal = [-1]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/seconds-from-time.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/seconds-from-time.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating format-date on concrete sequences in Java](/blog/java-xquery-fn-format-date/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`seconds-from-time(xs:time("23:11:12.43")) eq 12.43` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:decimal`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:decimal` returned by `fn:seconds-from-time(xs:time("13:20:10.5"))`?
