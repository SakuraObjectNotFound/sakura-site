---
title: "Evaluating escape-html-uri on concrete sequences in Java"
description: "The counts finish level. Bring on the values. Start with fn:escape-html-uri(\"ABCDEFGHIJKLMNOPQRSTUVWXYZ\") on Java 17. Saxon-HE 12.5 returns these item counts in order — 1, 1, 1."
pubDate: 2026-06-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "数量这一关没分出胜负。让返回值上台。从 fn:escape-html-uri(\"ABCDEFGHIJKLMNOPQRSTUVWXYZ\") 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、1 项。"
---

The first query is `fn:escape-html-uri("ABCDEFGHIJKLMNOPQRSTUVWXYZ")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:escape-html-uri(\"ABCDEFGHIJKLMNOPQRSTUVWXYZ\")",
            "fn:escape-html-uri(\"abcdedfghijklmnopqrstuvwxyz\")",
            "fn:escape-html-uri(codepoints-to-string((9, 65, 128)))"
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
  xs:string = [ABCDEFGHIJKLMNOPQRSTUVWXYZ]
items = 1
  xs:string = [abcdedfghijklmnopqrstuvwxyz]
items = 1
  xs:string = [%09A%C2%80]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/escape-html-uri.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/escape-html-uri.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating exactly-one on concrete sequences in Java](/blog/java-xquery-fn-exactly-one/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`fn:escape-html-uri("ABCDEFGHIJKLMNOPQRSTUVWXYZ")` returns a string. Its value `ABCDEFGHIJKLMNOPQRSTUVWXYZ` contains 26 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `ABCDEFGHIJKLMNOPQRSTUVWXYZ`? Try the comparison again with an empty string.
