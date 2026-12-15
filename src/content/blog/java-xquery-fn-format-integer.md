---
title: "Evaluating format-integer on concrete sequences in Java"
description: "A draw in the counting contest. Keep an eye on the type column. Start with string-join(for $i in 1 to 4 return format-integer($i, 'a')). Saxon-HE 12.5 returns one item per query with these values in order — \"abcd\" → \"ABCD\" → \"1,500,000\"."
pubDate: 2026-02-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "计数这场比赛平局，别漏看类型栏。从 string-join(for $i in 1 to 4 return format-integer($i, 'a')) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"abcd\" → \"ABCD\" → \"1,500,000\"。"
---

The first query is `string-join(for $i in 1 to 4 return format-integer($i, 'a'))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "string-join(for $i in 1 to 4 return format-integer($i, 'a'))",
            "string-join(for $i in 1 to 4 return format-integer($i, 'A'))",
            "format-integer(1500000, '0,000')"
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
  xs:string = [abcd]
items = 1
  xs:string = [ABCD]
items = 1
  xs:string = [1,500,000]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/format-integer.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/format-integer.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating format-time on concrete sequences in Java](/blog/java-xquery-fn-format-time/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`string-join(for $i in 1 to 4 return format-integer($i, 'a'))` returns a string. Its value `abcd` contains 4 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `abcd`? Try the comparison again with an empty string.
