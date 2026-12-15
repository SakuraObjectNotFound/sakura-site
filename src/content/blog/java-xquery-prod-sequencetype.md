---
title: "Evaluating SequenceType on concrete sequences in Java"
description: "Start with (fn:true(),fn:false()) instance of xs:boolean+. Saxon-HE 12.5 returns one item per query with these values in order — \"true\" → \"false\". Same headcount. Can one type safely handle every result?"
pubDate: 2026-06-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 (fn:true(),fn:false()) instance of xs:boolean+ 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"true\" → \"false\"。同样的条目数，能放心用同一个类型接吗？"
---

The first query is `(fn:true(),fn:false()) instance of xs:boolean+`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(fn:true(),fn:false()) instance of xs:boolean+",
            "(fn:true(),fn:false()) instance of xs:boolean?"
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

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/SequenceType.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/SequenceType.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating DecimalFormatDecl on concrete sequences in Java](/blog/java-xquery-prod-decimalformatdecl/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`(fn:true(),fn:false()) instance of xs:boolean+` gives Java the boolean `true`. I would also assert the item type, `xs:boolean`. Passing the string `"false"` to `fn:boolean` gives `true` because the string has five characters.

## A question to consider

`(fn:true(),fn:false()) instance of xs:boolean+` returned `true`. After a text round trip, would an `xs:boolean` cast and a call to `fn:boolean` both recover that value? Try the opposite value as well.
