---
title: "Evaluating zero-or-one on concrete sequences in Java"
description: "The counts look like copy and paste. Open the results before deciding. Start with fn:zero-or-one(xs:nonNegativeInteger(\"0\")). Saxon-HE 12.5 returns one item per query with these types in order — xs:nonNegativeInteger → xs:unsignedShort → xs:unsignedShort."
pubDate: 2026-09-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "单看数量像复制粘贴，展开内容再判断。从 fn:zero-or-one(xs:nonNegativeInteger(\"0\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:nonNegativeInteger → xs:unsignedShort → xs:unsignedShort。"
---

The first query is `fn:zero-or-one(xs:nonNegativeInteger("0"))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:zero-or-one(xs:nonNegativeInteger(\"0\"))",
            "fn:zero-or-one(xs:unsignedShort(\"44633\"))",
            "fn:zero-or-one(xs:unsignedShort(\"65535\"))"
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
  xs:nonNegativeInteger = [0]
items = 1
  xs:unsignedShort = [44633]
items = 1
  xs:unsignedShort = [65535]
```

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/zero-or-one.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/zero-or-one.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating string-join on concrete sequences in Java](/blog/java-xquery-fn-string-join/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`fn:zero-or-one(xs:nonNegativeInteger("0"))` and query 2 each yield one item, yet the type changes from `xs:nonNegativeInteger` to `xs:unsignedShort`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:nonNegativeInteger`, how should it handle the `xs:unsignedShort` returned by `fn:zero-or-one(xs:unsignedShort("44633"))`?
