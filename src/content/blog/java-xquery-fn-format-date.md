---
title: "Evaluating format-date on concrete sequences in Java"
description: "The counter has one answer. Give the results a harder question. Start with format-date(xs:date('2012-05-18'), '[Y9,999,*]'). Saxon-HE 12.5 returns one item per query with these values in order — \"2,012\" → \"+05:30\" → \"+13:00\"."
pubDate: 2026-09-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "计数器给了同一个答案，换个问题考考它。从 format-date(xs:date('2012-05-18'), '[Y9,999,*]') 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"2,012\" → \"+05:30\" → \"+13:00\"。"
---

The first query is `format-date(xs:date('2012-05-18'), '[Y9,999,*]')`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "format-date(xs:date('2012-05-18'), '[Y9,999,*]')",
            "format-date(xs:date('1987-12-13+05:30'), '[ZZ]')",
            "format-date(xs:date('1987-12-13+13:00'), '[ZZ]')"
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
  xs:string = [2,012]
items = 1
  xs:string = [+05:30]
items = 1
  xs:string = [+13:00]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/format-date.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/format-date.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating minutes-from-dateTime on concrete sequences in Java](/blog/java-xquery-fn-minutes-from-datetime/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`format-date(xs:date('2012-05-18'), '[Y9,999,*]')` returns a string. Its value `2,012` contains 5 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `2,012`? Try the comparison again with an empty string.
