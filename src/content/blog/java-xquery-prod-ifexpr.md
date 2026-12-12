---
title: "Evaluating IfExpr on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine IfExpr. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-11-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 按条件选择结果。本例并排记录每次查询返回的条目数量和内容，跟踪 IfExpr 在不同输入上的结果。"
---

The first query is `1 eq (if(xs:anyURI("example.com/")) then 1 else 0)`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "1 eq (if(xs:anyURI(\"example.com/\")) then 1 else 0)",
            "(if (3 != 2) then 16 else 0) + (if (8 = 7) then 4 else 1)",
            "fn:string-length(if (2 != 3) then 'foo' else 'expanded-foo')"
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
  xs:integer = [17]
items = 1
  xs:integer = [3]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/IfExpr.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/IfExpr.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating TreatExpr on concrete sequences in Java](/blog/java-xquery-prod-treatexpr/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`1 eq (if(xs:anyURI("example.com/")) then 1 else 0)` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:integer` returned by `(if (3 != 2) then 16 else 0) + (if (8 = 7) then 4 else 1)`?
