---
title: "Evaluating numeric-mod on concrete sequences in Java"
description: "Start with xs:float(\"-10000000\") mod xs:float(\"-10000000\"). Saxon-HE 12.5 returns one item per query with these types in order — xs:float → xs:double → xs:boolean. Don’t clock out after roll call. Read the name tags too."
pubDate: 2026-09-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 xs:float(\"-10000000\") mod xs:float(\"-10000000\") 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:float → xs:double → xs:boolean。数完条目先别下班，再翻翻每一项的名牌。"
---

The first query is `xs:float("-10000000") mod xs:float("-10000000")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:float(\"-10000000\") mod xs:float(\"-10000000\")",
            "xs:double(\"10000000\") mod xs:double(\"10000000\")",
            "(xs:decimal(5) mod xs:untypedAtomic(\"3\")) eq 2"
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
  xs:float = [-0]
items = 1
  xs:double = [0]
items = 1
  xs:boolean = [true]
```

Record the numeric input type beside the value. Identical printed digits can originate from integers, decimals or doubles, a distinction that matters to later division and rounding.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/numeric-mod.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/numeric-mod.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating gYearMonth-equal on concrete sequences in Java](/blog/java-xquery-op-gyearmonth-equal/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`xs:float("-10000000") mod xs:float("-10000000")` and query 2 each yield one item, yet the type changes from `xs:float` to `xs:double`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:float`, how should it handle the `xs:double` returned by `xs:double("10000000") mod xs:double("10000000")`?
