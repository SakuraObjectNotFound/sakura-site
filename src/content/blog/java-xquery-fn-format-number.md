---
title: "Evaluating format-number on concrete sequences in Java"
description: "Start with fn:format-number(12345.678, 'end9.9999e99end'). Saxon-HE 12.5 returns one item per query with these values in order — \"end1.2346e04end\" → \"087,504.481200\" → \"1.2346e04end\". A dead heat on numbers. Time for an identity check."
pubDate: 2026-04-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 fn:format-number(12345.678, 'end9.9999e99end') 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"end1.2346e04end\" → \"087,504.481200\" → \"1.2346e04end\"。每轮一样多，下一步该查条目的身份证了。"
---

The first query is `fn:format-number(12345.678, 'end9.9999e99end')`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:format-number(12345.678, 'end9.9999e99end')",
            "format-number(2392.14*36.58,'000,000.000000')",
            "fn:format-number(12345.678, '9.9999e99end')"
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
  xs:string = [end1.2346e04end]
items = 1
  xs:string = [087,504.481200]
items = 1
  xs:string = [1.2346e04end]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/format-number.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/format-number.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating encode-for-uri on concrete sequences in Java](/blog/java-xquery-fn-encode-for-uri/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`fn:format-number(12345.678, 'end9.9999e99end')` returns a string. Its value `end1.2346e04end` contains 15 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `end1.2346e04end`? Try the comparison again with an empty string.
