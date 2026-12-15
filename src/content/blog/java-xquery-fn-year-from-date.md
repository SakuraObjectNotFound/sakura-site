---
title: "Evaluating year-from-date on concrete sequences in Java"
description: "A tie on count. Values and types get the tiebreaker. Start with year-from-date(xs:date(\"2000-02-03\")) eq 2000. Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:integer → xs:integer."
pubDate: 2026-10-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "数量打成平手，内容和类型还得加赛。从 year-from-date(xs:date(\"2000-02-03\")) eq 2000 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:integer → xs:integer。"
---

The first query is `year-from-date(xs:date("2000-02-03")) eq 2000`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "year-from-date(xs:date(\"2000-02-03\")) eq 2000",
            "+fn:year-from-date(xs:date(\"1970-01-01Z\"))",
            "-fn:year-from-date(xs:date(\"1970-01-01Z\"))"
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
  xs:integer = [1970]
items = 1
  xs:integer = [-1970]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/year-from-date.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/year-from-date.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating tail on concrete sequences in Java](/blog/java-xquery-fn-tail/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`year-from-date(xs:date("2000-02-03")) eq 2000` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:integer` returned by `+fn:year-from-date(xs:date("1970-01-01Z"))`?
