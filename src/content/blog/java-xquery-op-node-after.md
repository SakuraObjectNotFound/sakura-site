---
title: "Evaluating node-after on concrete sequences in Java"
description: "The counts agree. Do the values and types get along too? Start with let $node := <a> <b/> <c/> </a> return not(exactly-one($node/b[1]) >> exactly-one($node/c[1])). Saxon-HE 12.5 returns one item per query with these values in order — \"true\" → \"false\"."
pubDate: 2026-07-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "条目数很有默契，值和类型也这么整齐吗？从 let $node := <a> <b/> <c/> </a> return not(exactly-one($node/b[1]) >> exactly-one($node/c[1])) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"true\" → \"false\"。"
---

The first query is `let $node := <a> <b/> <c/> </a> return not(exactly-one($node/b[1]) >> exactly-one($node/c[1]))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "let $node := <a> <b/> <c/> </a> \n      \treturn not(exactly-one($node/b[1]) >> exactly-one($node/c[1]))",
            "let $node := <a> <b/> <c/> </a> \n      \treturn not(not(exactly-one($node/b[1]) >> exactly-one($node/c[1])))"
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

Nodes carry identity and document position. Two nodes that print the same text can come from different constructions. Track their origin when testing set membership or order.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/node-after.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/node-after.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating dayTimeDuration-less-than on concrete sequences in Java](/blog/java-xquery-op-daytimeduration-less-than/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`let $node := <a> <b/> <c/> </a> return not(exactly-one($node/b[1]) >> exactly-one($node/c[1]))` gives Java the boolean `true`. I would also assert the item type, `xs:boolean`. Passing the string `"false"` to `fn:boolean` gives `true` because the string has five characters.

## A question to consider

`let $node := <a> <b/> <c/> </a> return not(exactly-one($node/b[1]) >> exactly-one($node/c[1]))` returned `true`. After a text round trip, would an `xs:boolean` cast and a call to `fn:boolean` both recover that value? Try the opposite value as well.
