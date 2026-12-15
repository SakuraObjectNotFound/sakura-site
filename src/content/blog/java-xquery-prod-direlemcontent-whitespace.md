---
title: "Evaluating DirElemContent.whitespace on concrete sequences in Java"
description: "A draw in the counting contest. Keep an eye on the type column. Start with string(<a> {1} <b> {1} </b> </a>). Saxon-HE 12.5 returns one item per query with these types in order — xs:string → xs:string → xs:boolean."
pubDate: 2026-08-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "计数这场比赛平局，别漏看类型栏。从 string(<a> {1} <b> {1} </b> </a>) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:string → xs:boolean。"
---

The first query is `string(<a> {1} <b> {1} </b> </a>)`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "string(<a> {1} <b> {1} </b> </a>)",
            "string(<e>123<b>XX</b>abc</e>)",
            "string(<e>'a''a'''a\"a\"\"a\"\"\"a\"</e>) eq \"'a''a'''a\"\"a\"\"\"\"a\"\"\"\"\"\"a\"\"\""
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
  xs:string = [11]
items = 1
  xs:string = [123XXabc]
items = 1
  xs:boolean = [true]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/DirElemContent.whitespace.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/DirElemContent.whitespace.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating WindowClause on concrete sequences in Java](/blog/java-xquery-prod-windowclause/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`string(<a> {1} <b> {1} </b> </a>)` and query 3 each yield one item, yet the type changes from `xs:string` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:string`, how should it handle the `xs:boolean` returned by `string(<e>'a''a'''a"a""a"""a"</e>) eq "'a''a'''a""a""""a""""""a"""`?
