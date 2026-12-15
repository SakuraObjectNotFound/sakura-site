---
title: "Evaluating encode-for-uri on concrete sequences in Java"
description: "Attendance stays steady. Look closer at who showed up. Start with (fn:encode-for-uri(\"examples example\")). Saxon-HE 12.5 returns one item per query with these values in order — \"examples%20example\" → \"examples%2Fexample\" → \"examples%27example\"."
pubDate: 2026-04-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "几轮点名人数没变，细看结果才有意思。从 (fn:encode-for-uri(\"examples example\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"examples%20example\" → \"examples%2Fexample\" → \"examples%27example\"。"
---

The first query is `(fn:encode-for-uri("examples example"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(fn:encode-for-uri(\"examples example\"))",
            "(fn:encode-for-uri(\"examples/example\"))",
            "(fn:encode-for-uri(\"examples'example\"))"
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
  xs:string = [examples%20example]
items = 1
  xs:string = [examples%2Fexample]
items = 1
  xs:string = [examples%27example]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/encode-for-uri.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/encode-for-uri.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating hours-from-time on concrete sequences in Java](/blog/java-xquery-fn-hours-from-time/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`(fn:encode-for-uri("examples example"))` returns a string. Its value `examples%20example` contains 18 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `examples%20example`? Try the comparison again with an empty string.
