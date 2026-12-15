---
title: "Evaluating compare on concrete sequences in Java"
description: "A dead heat on numbers. Time for an identity check. Start with fn:count(fn:compare(\"A Character String\",())). Saxon-HE 12.5 returns one item per query with these types in order — xs:integer → xs:boolean → xs:integer."
pubDate: 2026-07-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "每轮一样多，下一步该查条目的身份证了。从 fn:count(fn:compare(\"A Character String\",())) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:boolean → xs:integer。"
---

The first query is `fn:count(fn:compare("A Character String",()))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:count(fn:compare(\"A Character String\",()))",
            "not(codepoint-equal(\"cow\", \"a string\"))",
            "fn:compare(\"comparecompare\",\"compare\")"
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
  xs:integer = [0]
items = 1
  xs:boolean = [true]
items = 1
  xs:integer = [1]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/compare.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/compare.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating subsequence on concrete sequences in Java](/blog/java-xquery-fn-subsequence/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`fn:count(fn:compare("A Character String",()))` and query 2 each yield one item, yet the type changes from `xs:integer` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:integer`, how should it handle the `xs:boolean` returned by `not(codepoint-equal("cow", "a string"))`?
