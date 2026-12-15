---
title: "Evaluating AxisStep on concrete sequences in Java"
description: "Attendance stays steady. Look closer at who showed up. Start with count(<a><b/><b/></a>/b[1]/preceding-sibling::b). Saxon-HE 12.5 returns one item per query with these types in order — xs:integer → xs:integer → xs:boolean."
pubDate: 2026-04-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "几轮点名人数没变，细看结果才有意思。从 count(<a><b/><b/></a>/b[1]/preceding-sibling::b) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:integer → xs:boolean。"
---

The first query is `count(<a><b/><b/></a>/b[1]/preceding-sibling::b)`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "count(<a><b/><b/></a>/b[1]/preceding-sibling::b)",
            "count(<a><b/><b/></a>/b[2]/preceding-sibling::b)",
            "empty(<e attr=\"\"/>/descendant-or-self::node())"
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
  xs:integer = [1]
items = 1
  xs:boolean = [false]
```

Track the current sequence and the action applied to each item. Filtering or expansion can change positions. Inspect the sequence immediately before and after that step.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/AxisStep.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/AxisStep.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating AxisStep.preceding on concrete sequences in Java](/blog/java-xquery-prod-axisstep-preceding/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`count(<a><b/><b/></a>/b[1]/preceding-sibling::b)` and query 3 each yield one item, yet the type changes from `xs:integer` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:integer`, how should it handle the `xs:boolean` returned by `empty(<e attr=""/>/descendant-or-self::node())`?
