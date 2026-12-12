---
title: "Evaluating CastExpr.derived on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine CastExpr.derived. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 执行显式类型转换。本例并排记录每次查询返回的条目数量和内容，跟踪 CastExpr.derived 在不同输入上的结果。"
---

The first query is `xs:NMTOKEN('NMTOKEN') cast as xs:NMTOKEN`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:NMTOKEN('NMTOKEN') cast as xs:NMTOKEN",
            "let $value := xs:long(10) return $value cast as xs:int",
            "xs:language('en-gb') cast as xs:language"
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
  xs:NMTOKEN = [NMTOKEN]
items = 1
  xs:int = [10]
items = 1
  xs:language = [en-gb]
```

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/CastExpr.derived.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/CastExpr.derived.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating AxisStep.following-sibling on concrete sequences in Java](/blog/java-xquery-prod-axisstep-following-sibling/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`xs:NMTOKEN('NMTOKEN') cast as xs:NMTOKEN` and query 2 each yield one item, yet the type changes from `xs:NMTOKEN` to `xs:int`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:NMTOKEN`, how should it handle the `xs:int` returned by `let $value := xs:long(10) return $value cast as xs:int`?
