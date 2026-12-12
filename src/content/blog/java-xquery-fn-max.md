---
title: "Evaluating max on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine max. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-11-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 选取最大值。本例并排记录每次查询返回的条目数量和内容，跟踪 max 在不同输入上的结果。"
---

The first query is `fn:max((xs:short("-32768"),xs:short("-32768")))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:max((xs:short(\"-32768\"),xs:short(\"-32768\")))",
            "fn:max((xs:short(\"-5324\"),xs:short(\"-32768\")))",
            "fn:max((xs:short(\"-32768\"),xs:short(\"32767\")))"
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
  xs:short = [-32768]
items = 1
  xs:short = [-5324]
items = 1
  xs:short = [32767]
```

Record the numeric input type beside the value. Identical printed digits can originate from integers, decimals or doubles, a distinction that matters to later division and rounding.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/max.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/max.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating local-name on concrete sequences in Java](/blog/java-xquery-fn-local-name/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`fn:max((xs:short("-32768"),xs:short("-32768")))` yields `-32768` of type `xs:short`. Every query here returns that type, with `32767` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `fn:max((xs:short("-32768"),xs:short("-32768")))`, if you saved only the text of `-32768`, how would you recover `xs:short` on readback? Which conversions would still be necessary if you kept the type?
