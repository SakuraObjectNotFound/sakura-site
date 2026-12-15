---
title: "Evaluating DecimalFormatDecl on concrete sequences in Java"
description: "A draw in the counting contest. Keep an eye on the type column. Start with DecimalFormatDecl. Saxon-HE 12.5 returns one item per query with these values in order — \"-26,931.4\" → \"+26,931.4\"."
pubDate: 2026-06-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "计数这场比赛平局，别漏看类型栏。从 DecimalFormatDecl 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"-26,931.4\" → \"+26,931.4\"。"
---

The first query is `declare default decimal-format digit="!" pattern-separator="\"; format-number(-26931.4,'!!!,!!!.!!!')`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "declare default decimal-format digit=\"!\" pattern-separator=\"\\\";\n        format-number(-26931.4,'!!!,!!!.!!!')",
            "declare default decimal-format digit=\"!\" pattern-separator=\"\\\";\n        format-number(26931.4,'+!!!,!!!.!!!\\-!!,!!!.!!!')"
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
  xs:string = [-26,931.4]
items = 1
  xs:string = [+26,931.4]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/DecimalFormatDecl.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/DecimalFormatDecl.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating DirElemContent on concrete sequences in Java](/blog/java-xquery-prod-direlemcontent/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`declare default decimal-format digit="!" pattern-separator="\"; format-number(-26931.4,'!!!,!!!.!!!')` returns a string. Its value `-26,931.4` contains 9 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `-26,931.4`? Try the comparison again with an empty string.
