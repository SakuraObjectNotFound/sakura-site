---
title: "Evaluating numeric-divide on concrete sequences in Java"
description: "Start with (xs:double(3) div xs:untypedAtomic(\"3\")) eq 1. Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:integer → xs:float. Attendance stays steady. Look closer at who showed up."
pubDate: 2026-09-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 (xs:double(3) div xs:untypedAtomic(\"3\")) eq 1 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:integer → xs:float。几轮点名人数没变，细看结果才有意思。"
---

The first query is `(xs:double(3) div xs:untypedAtomic("3")) eq 1`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(xs:double(3) div xs:untypedAtomic(\"3\")) eq 1",
            "xs:unsignedShort(\"0\") div xs:unsignedShort(\"44633\")",
            "xs:float(\"0\") div xs:float(\"-3.4028235E38\")"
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
  xs:integer = [0]
items = 1
  xs:float = [-0]
```

Record the numeric input type beside the value. Identical printed digits can originate from integers, decimals or doubles, a distinction that matters to later division and rounding.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/numeric-divide.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/numeric-divide.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating numeric-mod on concrete sequences in Java](/blog/java-xquery-op-numeric-mod/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`(xs:double(3) div xs:untypedAtomic("3")) eq 1` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:integer`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:integer` returned by `xs:unsignedShort("0") div xs:unsignedShort("44633")`?
