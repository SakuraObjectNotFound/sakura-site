---
title: "Evaluating concat on concrete sequences in Java"
description: "Same headcount. Can one type safely handle every result? Start with fn:concat(xs:short(\"32767\"),xs:short(\"-32768\")). Saxon-HE 12.5 returns one item per query with these values in order — \"32767-32768\" → \"-5324-32768\" → \"-32768-5324\"."
pubDate: 2026-02-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "同样的条目数，能放心用同一个类型接吗？从 fn:concat(xs:short(\"32767\"),xs:short(\"-32768\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"32767-32768\" → \"-5324-32768\" → \"-32768-5324\"。"
---

The first query is `fn:concat(xs:short("32767"),xs:short("-32768"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:concat(xs:short(\"32767\"),xs:short(\"-32768\"))",
            "fn:concat(xs:short(\"-5324\"),xs:short(\"-32768\"))",
            "fn:concat(xs:short(\"-32768\"),xs:short(\"-5324\"))"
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
  xs:string = [32767-32768]
items = 1
  xs:string = [-5324-32768]
items = 1
  xs:string = [-32768-5324]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/concat.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/concat.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating index-of on concrete sequences in Java](/blog/java-xquery-fn-index-of/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`fn:concat(xs:short("32767"),xs:short("-32768"))` returns a string. Its value `32767-32768` contains 11 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `32767-32768`? Try the comparison again with an empty string.
