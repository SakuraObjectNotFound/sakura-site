---
title: "Evaluating string on concrete sequences in Java"
description: "Start with fn:string(xs:nonNegativeInteger(\"0\")). Saxon-HE 12.5 returns one item per query with these values in order — \"0\" → \"65535\" → \"44633\". A tie on count. Values and types get the tiebreaker."
pubDate: 2026-10-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 fn:string(xs:nonNegativeInteger(\"0\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"0\" → \"65535\" → \"44633\"。数量打成平手，内容和类型还得加赛。"
---

The first query is `fn:string(xs:nonNegativeInteger("0"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:string(xs:nonNegativeInteger(\"0\"))",
            "fn:string(xs:unsignedShort(\"65535\"))",
            "fn:string(xs:unsignedShort(\"44633\"))"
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
  xs:string = [0]
items = 1
  xs:string = [65535]
items = 1
  xs:string = [44633]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/string.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/string.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating seconds-from-time on concrete sequences in Java](/blog/java-xquery-fn-seconds-from-time/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`fn:string(xs:nonNegativeInteger("0"))` returns a string. Its value `0` contains 1 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `0`? Try the comparison again with an empty string.
