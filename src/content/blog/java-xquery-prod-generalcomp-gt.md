---
title: "Evaluating GeneralComp.gt on concrete sequences in Java"
description: "Start with (<a>10000</a>,<b>50000</b>) > (<a>10000</a>). Saxon-HE 12.5 returns one item per query with these values in order — \"true\" → \"false\". Don’t clock out after roll call. Read the name tags too."
pubDate: 2026-09-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 (<a>10000</a>,<b>50000</b>) > (<a>10000</a>) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"true\" → \"false\"。数完条目先别下班，再翻翻每一项的名牌。"
---

The first query is `(<a>10000</a>,<b>50000</b>) > (<a>10000</a>)`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(<a>10000</a>,<b>50000</b>) > (<a>10000</a>)",
            "(<a>10000</a>) > (<a>10000</a>,<b>50000</b>)"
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
  xs:boolean = [false]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/GeneralComp.gt.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/GeneralComp.gt.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating NodeTest on concrete sequences in Java](/blog/java-xquery-prod-nodetest/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`(<a>10000</a>,<b>50000</b>) > (<a>10000</a>)` gives Java the boolean `true`. I would also assert the item type, `xs:boolean`. Passing the string `"false"` to `fn:boolean` gives `true` because the string has five characters.

## A question to consider

`(<a>10000</a>,<b>50000</b>) > (<a>10000</a>)` returned `true`. After a text round trip, would an `xs:boolean` cast and a call to `fn:boolean` both recover that value? Try the opposite value as well.
