---
title: "Evaluating StringConstructor on concrete sequences in Java"
description: "Don’t clock out after roll call. Read the name tags too. Start with <a>Today is {xs:date('2012-05-05')}</a> on Java 17. Saxon-HE 12.5 returns these item counts in order — 1, 1, 1."
pubDate: 2026-01-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "数完条目先别下班，再翻翻每一项的名牌。从 <a>Today is {xs:date('2012-05-05')}</a> 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、1 项。"
---

The first query is `<a>Today is {xs:date('2012-05-05')}</a>`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "<a>Today is `{xs:date('2012-05-05')}`</a>",
            "``[ *`{xs:date('2012-05-05')}`* ]``",
            "``[` *`{ }`* `]``"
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
  XdmNode = [Today is `2012-05-05`]
items = 1
  xs:string = [ *2012-05-05* ]
items = 1
  xs:string = [` ** `]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/StringConstructor.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/StringConstructor.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating WhereClause on concrete sequences in Java](/blog/java-xquery-prod-whereclause/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

The first query and query 2 each yield one item, yet the type changes from `XdmNode` to `xs:string`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `XdmNode`, how should it handle the `xs:string` returned by `` ``[ *`{xs:date('2012-05-05')}`* ]`` ``?
