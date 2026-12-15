---
title: "Evaluating float on concrete sequences in Java"
description: "A tie on count. Values and types get the tiebreaker. Start with 1 div xs:float(\"-0\") ne 1 div xs:float(\"0\"). Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:string → xs:integer."
pubDate: 2026-02-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "数量打成平手，内容和类型还得加赛。从 1 div xs:float(\"-0\") ne 1 div xs:float(\"0\") 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:string → xs:integer。"
---

The first query is `1 div xs:float("-0") ne 1 div xs:float("0")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "1 div xs:float(\"-0\") ne 1 div xs:float(\"0\")",
            "fn:string(xs:float(\"-0\"))",
            "count(xs:float(()))"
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
  xs:boolean = [true]
items = 1
  xs:string = [-0]
items = 1
  xs:integer = [0]
```

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

## Sources and further reading
- [2025-10-28 · W3C QT3 · xs/float.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/xs/float.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating token on concrete sequences in Java](/blog/java-xquery-xs-token/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`1 div xs:float("-0") ne 1 div xs:float("0")` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:string`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:string` returned by `fn:string(xs:float("-0"))`?
