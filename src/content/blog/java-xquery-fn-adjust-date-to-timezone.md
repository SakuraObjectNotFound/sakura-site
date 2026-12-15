---
title: "Evaluating adjust-date-to-timezone on concrete sequences in Java"
description: "The counts agree. Do the values and types get along too? Start with fn:adjust-date-to-timezone(xs:date(\"2002-03-07\"), ()). Saxon-HE 12.5 returns one item per query with these types in order — xs:date → xs:integer → xs:boolean."
pubDate: 2026-10-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "条目数很有默契，值和类型也这么整齐吗？从 fn:adjust-date-to-timezone(xs:date(\"2002-03-07\"), ()) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:date → xs:integer → xs:boolean。"
---

The first query is `fn:adjust-date-to-timezone(xs:date("2002-03-07"), ())`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:adjust-date-to-timezone(xs:date(\"2002-03-07\"), ())",
            "fn:count(fn:adjust-date-to-timezone(()))",
            "empty(adjust-date-to-timezone((), ()))"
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
  xs:date = [2002-03-07]
items = 1
  xs:integer = [0]
items = 1
  xs:boolean = [true]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/adjust-date-to-timezone.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/adjust-date-to-timezone.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating codepoints-to-string on concrete sequences in Java](/blog/java-xquery-fn-codepoints-to-string/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`fn:adjust-date-to-timezone(xs:date("2002-03-07"), ())` and query 2 each yield one item, yet the type changes from `xs:date` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:date`, how should it handle the `xs:integer` returned by `fn:count(fn:adjust-date-to-timezone(()))`?
