---
title: "Evaluating iri-to-uri on concrete sequences in Java"
description: "A dead heat on numbers. Time for an identity check. Start with iri-to-uri(xs:untypedAtomic(\"a string\")). Saxon-HE 12.5 returns one item per query with these values in order — \"a%20string\" → \"example&example\" → \"example-example\"."
pubDate: 2026-11-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "每轮一样多，下一步该查条目的身份证了。从 iri-to-uri(xs:untypedAtomic(\"a string\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"a%20string\" → \"example&example\" → \"example-example\"。"
---

The first query is `iri-to-uri(xs:untypedAtomic("a string"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "iri-to-uri(xs:untypedAtomic(\"a string\"))",
            "fn:iri-to-uri(\"example&amp;example\")",
            "fn:iri-to-uri(\"example-example\")"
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
  xs:string = [a%20string]
items = 1
  xs:string = [example&example]
items = 1
  xs:string = [example-example]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/iri-to-uri.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/iri-to-uri.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating hours-from-duration on concrete sequences in Java](/blog/java-xquery-fn-hours-from-duration/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`iri-to-uri(xs:untypedAtomic("a string"))` returns a string. Its value `a%20string` contains 10 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `a%20string`? Try the comparison again with an empty string.
