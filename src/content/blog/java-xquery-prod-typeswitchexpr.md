---
title: "Evaluating TypeswitchExpr on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine TypeswitchExpr. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 按输入类型分派。本例并排记录每次查询返回的条目数量和内容，跟踪 TypeswitchExpr 在不同输入上的结果。"
---

The first query is `xs:string((1 to 10)[. mod 2 = 0] instance of xs:integer+)`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:string((1 to 10)[. mod 2 = 0] instance of xs:integer+)",
            "typeswitch (<e/>) \n\t case xs:integer | xs:string return 1\n\t default $v return 0",
            "typeswitch ((1 to 10)[. mod 2 = 0]) case xs:integer+ return false() default return true()"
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
  xs:string = [true]
items = 1
  xs:integer = [0]
items = 1
  xs:boolean = [false]
```

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/TypeswitchExpr.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/TypeswitchExpr.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating CastableExpr on concrete sequences in Java](/blog/java-xquery-prod-castableexpr/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`xs:string((1 to 10)[. mod 2 = 0] instance of xs:integer+)` and query 2 each yield one item, yet the type changes from `xs:string` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:string`, how should it handle the `xs:integer` returned by `typeswitch (<e/>) case xs:integer | xs:string return 1 default $v return 0`?
