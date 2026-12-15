---
title: "Evaluating format-time on concrete sequences in Java"
description: "Attendance stays steady. Look closer at who showed up. Start with format-time(xs:time('12:01:01.133'), \"[f,2-4]\"). Saxon-HE 12.5 returns one item per query with these values in order — \"133\" → \"13\" → \"135000\"."
pubDate: 2026-02-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "几轮点名人数没变，细看结果才有意思。从 format-time(xs:time('12:01:01.133'), \"[f,2-4]\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"133\" → \"13\" → \"135000\"。"
---

The first query is `format-time(xs:time('12:01:01.133'), "[f,2-4]")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "format-time(xs:time('12:01:01.133'), \"[f,2-4]\")",
            "format-time(xs:time('12:01:01.133'), \"[f,*-2]\")",
            "format-time(xs:time('12:01:01.135'), \"[f,6-*]\")"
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
  xs:string = [133]
items = 1
  xs:string = [13]
items = 1
  xs:string = [135000]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/format-time.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/format-time.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating month-from-date on concrete sequences in Java](/blog/java-xquery-fn-month-from-date/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`format-time(xs:time('12:01:01.133'), "[f,2-4]")` returns a string. Its value `133` contains 3 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `133`? Try the comparison again with an empty string.
