---
title: "Evaluating empty on concrete sequences in Java"
description: "A dead heat on numbers. Time for an identity check. Start with empty(for $x in (1 to 10)[. mod 2 = 0] return true()). Saxon-HE 12.5 returns one item per query with these values in order — \"false\" → \"true\"."
pubDate: 2026-10-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "每轮一样多，下一步该查条目的身份证了。从 empty(for $x in (1 to 10)[. mod 2 = 0] return true()) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"false\" → \"true\"。"
---

The first query is `empty(for $x in (1 to 10)[. mod 2 = 0] return true())`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "empty(for $x in (1 to 10)[. mod 2 = 0] return true())",
            "not(empty( ((), 1, \"string\") ))"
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
  xs:boolean = [false]
items = 1
  xs:boolean = [true]
```

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/empty.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/empty.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating timezone-from-time on concrete sequences in Java](/blog/java-xquery-fn-timezone-from-time/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`empty(for $x in (1 to 10)[. mod 2 = 0] return true())` gives Java the boolean `false`. I would also assert the item type, `xs:boolean`. Passing the string `"false"` to `fn:boolean` gives `true` because the string has five characters.

## A question to consider

`empty(for $x in (1 to 10)[. mod 2 = 0] return true())` returned `false`. After a text round trip, would an `xs:boolean` cast and a call to `fn:boolean` both recover that value? Try the opposite value as well.
