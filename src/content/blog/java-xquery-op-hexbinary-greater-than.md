---
title: "Evaluating hexBinary-greater-than on concrete sequences in Java"
description: "The counts agree. Do the values and types get along too? Start with xs:untypedAtomic(\"0001\") > xs:hexBinary(\"0002\"). Saxon-HE 12.5 returns one item per query with these types in order — xs:boolean → xs:boolean → xs:hexBinary."
pubDate: 2026-08-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "条目数很有默契，值和类型也这么整齐吗？从 xs:untypedAtomic(\"0001\") > xs:hexBinary(\"0002\") 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:boolean → xs:hexBinary。"
---

The first query is `xs:untypedAtomic("0001") > xs:hexBinary("0002")`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:untypedAtomic(\"0001\") > xs:hexBinary(\"0002\")",
            "xs:hexBinary(\"FF\") ge  xs:hexBinary(\"aa\")",
            "max((xs:hexBinary('aa'), xs:hexBinary('bb'), xs:hexBinary('88')))"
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
  xs:boolean = [false]
items = 1
  xs:boolean = [true]
items = 1
  xs:hexBinary = [BB]
```

Identify the operand types and comparison operator in each expression. A general comparison looks for a matching pair across sequences. A value comparison takes at most one atomic value per operand. Include type and cardinality in a regression test name.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/hexBinary-greater-than.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/hexBinary-greater-than.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating concatenate on concrete sequences in Java](/blog/java-xquery-op-concatenate/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`xs:untypedAtomic("0001") > xs:hexBinary("0002")` and query 3 each yield one item, yet the type changes from `xs:boolean` to `xs:hexBinary`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:hexBinary` returned by `max((xs:hexBinary('aa'), xs:hexBinary('bb'), xs:hexBinary('88')))`?
