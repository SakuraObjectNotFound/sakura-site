---
title: "Evaluating max on concrete sequences in Java"
description: "A dead heat on numbers. Time for an identity check. Start with fn:max((xs:short(\"-32768\"),xs:short(\"-32768\"))). Saxon-HE 12.5 returns one item per query with these values in order — \"-32768\" → \"-5324\" → \"32767\"."
pubDate: 2026-11-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "每轮一样多，下一步该查条目的身份证了。从 fn:max((xs:short(\"-32768\"),xs:short(\"-32768\"))) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"-32768\" → \"-5324\" → \"32767\"。"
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
