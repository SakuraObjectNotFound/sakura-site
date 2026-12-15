---
title: "Evaluating distinct-values on concrete sequences in Java"
description: "Don’t clock out after roll call. Read the name tags too. Start with fn:distinct-values((xs:unsignedShort(\"65535\"))). Saxon-HE 12.5 returns one item per query with these types in order — xs:unsignedShort → xs:unsignedShort → xs:float."
pubDate: 2026-03-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "数完条目先别下班，再翻翻每一项的名牌。从 fn:distinct-values((xs:unsignedShort(\"65535\"))) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:unsignedShort → xs:unsignedShort → xs:float。"
---

The first query is `fn:distinct-values((xs:unsignedShort("65535")))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:distinct-values((xs:unsignedShort(\"65535\")))",
            "fn:distinct-values((xs:unsignedShort(\"44633\")))",
            "fn:distinct-values((xs:float(\"-3.4028235E38\")))"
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
  xs:unsignedShort = [65535]
items = 1
  xs:unsignedShort = [44633]
items = 1
  xs:float = [-3.4028235E38]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/distinct-values.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/distinct-values.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating namespace-uri-for-prefix on concrete sequences in Java](/blog/java-xquery-fn-namespace-uri-for-prefix/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

`fn:distinct-values((xs:unsignedShort("65535")))` and query 3 each yield one item, yet the type changes from `xs:unsignedShort` to `xs:float`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:unsignedShort`, how should it handle the `xs:float` returned by `fn:distinct-values((xs:float("-3.4028235E38")))`?
