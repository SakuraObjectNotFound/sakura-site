---
title: "Evaluating normalizedString on concrete sequences in Java"
description: "Start with xs:normalizedString(xs:normalizedString(\"test\")). Saxon-HE 12.5 returns one item per query with these types in order — xs:normalizedString → xs:boolean → xs:normalizedString. Same headcount. Can one type safely handle every result?"
pubDate: 2026-08-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 xs:normalizedString(xs:normalizedString(\"test\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:normalizedString → xs:boolean → xs:normalizedString。同样的条目数，能放心用同一个类型接吗？"
---

The first query is `xs:normalizedString(xs:normalizedString("test"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:normalizedString(xs:normalizedString(\"test\"))",
            "xs:normalizedString(\"test\") castable as xs:normalizedString",
            "xs:normalizedString(5)"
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
  xs:normalizedString = [test]
items = 1
  xs:boolean = [true]
items = 1
  xs:normalizedString = [5]
```

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

## Sources and further reading
- [2025-10-28 · W3C QT3 · xs/normalizedString.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/xs/normalizedString.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating numeric on concrete sequences in Java](/blog/java-xquery-xs-numeric/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`xs:normalizedString(xs:normalizedString("test"))` and query 2 each yield one item, yet the type changes from `xs:normalizedString` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:normalizedString`, how should it handle the `xs:boolean` returned by `xs:normalizedString("test") castable as xs:normalizedString`?
