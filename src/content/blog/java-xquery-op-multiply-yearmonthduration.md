---
title: "Evaluating multiply-yearMonthDuration on concrete sequences in Java"
description: "The counts look like copy and paste. Open the results before deciding. Start with fn:count((xs:yearMonthDuration(\"P13Y09M\") *-0)). Saxon-HE 12.5 returns one item per query with these types in order — xs:integer → xs:string → xs:yearMonthDuration."
pubDate: 2026-04-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "单看数量像复制粘贴，展开内容再判断。从 fn:count((xs:yearMonthDuration(\"P13Y09M\") *-0)) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:string → xs:yearMonthDuration。"
---

The first query is `fn:count((xs:yearMonthDuration("P13Y09M") *-0))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:count((xs:yearMonthDuration(\"P13Y09M\") *-0))",
            "fn:string(xs:yearMonthDuration(\"P03Y08M\") * 2.0)",
            "xs:yearMonthDuration(\"P0Y0M\") * xs:double(\"0\")"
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
  xs:integer = [1]
items = 1
  xs:string = [P7Y4M]
items = 1
  xs:yearMonthDuration = [P0M]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/multiply-yearMonthDuration.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/multiply-yearMonthDuration.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating concat on concrete sequences in Java](/blog/java-xquery-op-concat/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`fn:count((xs:yearMonthDuration("P13Y09M") *-0))` and query 2 each yield one item, yet the type changes from `xs:integer` to `xs:string`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:integer`, how should it handle the `xs:string` returned by `fn:string(xs:yearMonthDuration("P03Y08M") * 2.0)`?
