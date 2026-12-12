---
title: "Evaluating ArrayTest on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine ArrayTest. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 检查数组类型。本例并排记录每次查询返回的条目数量和内容，跟踪 ArrayTest 在不同输入上的结果。"
---

The first query is `<chapter ref="{[1, 5 to 7, 9]}"/>/@ref/string()`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "<chapter ref=\"{[1, 5 to 7, 9]}\"/>/@ref/string()",
            "[(\"A\", \"B\"), \"C\"] instance of array(xs:string)",
            "[xs:integer(\"10\")] instance of array(xs:decimal)"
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
  xs:string = [1 5 6 7 9]
items = 1
  xs:boolean = [false]
items = 1
  xs:boolean = [true]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/ArrayTest.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/ArrayTest.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating TypeswitchExpr on concrete sequences in Java](/blog/java-xquery-prod-typeswitchexpr/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`<chapter ref="{[1, 5 to 7, 9]}"/>/@ref/string()` and query 2 each yield one item, yet the type changes from `xs:string` to `xs:boolean`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:string`, how should it handle the `xs:boolean` returned by `[("A", "B"), "C"] instance of array(xs:string)`?
