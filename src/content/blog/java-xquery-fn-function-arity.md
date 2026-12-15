---
title: "Evaluating function-arity on concrete sequences in Java"
description: "The counts agree. Do the values and types get along too? Start with fn:function-arity( function($node){name($node)} ). Saxon-HE 12.5 returns one item per query with these values in order — \"1\" → \"2\"."
pubDate: 2026-03-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "条目数很有默契，值和类型也这么整齐吗？从 fn:function-arity( function($node){name($node)} ) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"1\" → \"2\"。"
---

The first query is `fn:function-arity( function($node){name($node)} )`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:function-arity( function($node){name($node)} )",
            "fn:function-arity( function($arg1, $arg2)\n                               { subsequence($arg1, $arg2, 1) } )"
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
  xs:integer = [2]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/function-arity.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/function-arity.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating string-to-codepoints on concrete sequences in Java](/blog/java-xquery-fn-string-to-codepoints/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

`fn:function-arity( function($node){name($node)} )` yields `1` of type `xs:integer`. Every query here returns that type, with `2` in the last run. I would test both values before choosing a Java representation.

## A question to consider

For `fn:function-arity( function($node){name($node)} )`, if you saved only the text of `1`, how would you recover `xs:integer` on readback? Which conversions would still be necessary if you kept the type?
