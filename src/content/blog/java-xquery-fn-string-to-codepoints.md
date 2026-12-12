---
title: "Evaluating string-to-codepoints on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine string-to-codepoints. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-03-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 读取文本的码点。本例并排记录每次查询返回的条目数量和内容，跟踪 string-to-codepoints 在不同输入上的结果。"
---

The first query is `fn:exists(fn:string-to-codepoints("A String"))`.

Read the `items` lines first. The item counts, in order, are 1, 8 and 1. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:exists(fn:string-to-codepoints(\"A String\"))",
            "fn:string-to-codepoints(xs:string(\"A String\"))",
            "fn:empty(fn:string-to-codepoints(\"A String\"))"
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
items = 8
  xs:integer = [65]
  xs:integer = [32]
  xs:integer = [83]
  xs:integer = [116]
  xs:integer = [114]
  xs:integer = [105]
  xs:integer = [110]
  xs:integer = [103]
items = 1
  xs:boolean = [false]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/string-to-codepoints.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/string-to-codepoints.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating normalize-unicode on concrete sequences in Java](/blog/java-xquery-fn-normalize-unicode/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

A caller taking only the first item from `fn:string-to-codepoints(xs:string("A String"))` would keep `65`. This run produced 8 items and ended with `103`. An assertion on the first value alone could let 7 missing items go unnoticed.

## A question to consider

Consider the group that starts with `fn:exists(fn:string-to-codepoints("A String"))`. How would you test all 8 items in result 2 for both omissions and changes in order?
