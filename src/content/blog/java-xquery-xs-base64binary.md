---
title: "Evaluating base64Binary on concrete sequences in Java"
description: "Start with xs:base64Binary(xs:hexBinary(\"01020304\")). Saxon-HE 12.5 returns one item per query with these types in order — xs:base64Binary → xs:hexBinary → xs:base64Binary. Same number of seats filled. Check the names each round."
pubDate: 2026-11-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 xs:base64Binary(xs:hexBinary(\"01020304\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:base64Binary → xs:hexBinary → xs:base64Binary。座位都坐满了，看看每轮坐的是谁。"
---

The first query is `xs:base64Binary(xs:hexBinary("01020304"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:base64Binary(xs:hexBinary(\"01020304\"))",
            "xs:hexBinary(xs:base64Binary(\"AQIDBA==\"))",
            "xs:base64Binary(xs:hexBinary(\"aabbcc\"))"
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
  xs:base64Binary = [AQIDBA==]
items = 1
  xs:hexBinary = [01020304]
items = 1
  xs:base64Binary = [qrvM]
```

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

## Sources and further reading
- [2025-10-28 · W3C QT3 · xs/base64Binary.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/xs/base64Binary.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating normalizedString on concrete sequences in Java](/blog/java-xquery-xs-normalizedstring/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`xs:base64Binary(xs:hexBinary("01020304"))` and query 2 each yield one item, yet the type changes from `xs:base64Binary` to `xs:hexBinary`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:base64Binary`, how should it handle the `xs:hexBinary` returned by `xs:hexBinary(xs:base64Binary("AQIDBA=="))`?
