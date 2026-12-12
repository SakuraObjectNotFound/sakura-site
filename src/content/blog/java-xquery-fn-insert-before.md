---
title: "Evaluating insert-before on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine insert-before. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-05-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 在指定位置前插入条目。本例并排记录每次查询返回的条目数量和内容，跟踪 insert-before 在不同输入上的结果。"
---

The first query is `count(insert-before((1, 2, 3, 4), 30, ())) eq 4`.

Read the `items` lines first. The item counts, in order, are 1, 4 and 4. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "count(insert-before((1, 2, 3, 4), 30, ())) eq 4",
            "fn:insert-before( (\"a\", \"b\", \"c\"),2, xs:string(\" \"))",
            "fn:insert-before( (\"a\", \"b\", \"c\"),2, xs:float(\"-0\"))"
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
items = 4
  xs:string = [a]
  xs:string = [ ]
  xs:string = [b]
  xs:string = [c]
items = 4
  xs:string = [a]
  xs:float = [-0]
  xs:string = [b]
  xs:string = [c]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/insert-before.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/insert-before.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating parse-json on concrete sequences in Java](/blog/java-xquery-fn-parse-json/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

A caller taking only the first item from `fn:insert-before( ("a", "b", "c"),2, xs:string(" "))` would keep `a`. This run produced 4 items and ended with `c`. An assertion on the first value alone could let 3 missing items go unnoticed.

## A question to consider

Consider the group that starts with `count(insert-before((1, 2, 3, 4), 30, ())) eq 4`. How would you test all 4 items in result 2 for both omissions and changes in order?
