---
title: "Evaluating gMonth-equal on concrete sequences in Java"
description: "The counts look like copy and paste. Open the results before deciding. Start with (xs:gMonth(\"--12-05:00\") eq xs:gMonth(\"--12Z\")). Saxon-HE 12.5 returns one item per query with these values in order — \"false\" → \"true\"."
pubDate: 2026-07-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "单看数量像复制粘贴，展开内容再判断。从 (xs:gMonth(\"--12-05:00\") eq xs:gMonth(\"--12Z\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"false\" → \"true\"。"
---

The first query is `(xs:gMonth("--12-05:00") eq xs:gMonth("--12Z"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(xs:gMonth(\"--12-05:00\") eq xs:gMonth(\"--12Z\"))",
            "fn:not(xs:gMonth(\"--11Z\") eq xs:gMonth(\"--10Z\"))"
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

Identify the operand types and comparison operator in each expression. A general comparison looks for a matching pair across sequences. A value comparison takes at most one atomic value per operand. Include type and cardinality in a regression test name.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/gMonth-equal.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/gMonth-equal.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating divide-dayTimeDuration on concrete sequences in Java](/blog/java-xquery-op-divide-daytimeduration/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`(xs:gMonth("--12-05:00") eq xs:gMonth("--12Z"))` gives Java the boolean `false`. I would also assert the item type, `xs:boolean`. Passing the string `"false"` to `fn:boolean` gives `true` because the string has five characters.

## A question to consider

`(xs:gMonth("--12-05:00") eq xs:gMonth("--12Z"))` returned `false`. After a text round trip, would an `xs:boolean` cast and a call to `fn:boolean` both recover that value? Try the opposite value as well.
