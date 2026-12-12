---
title: "Evaluating NameTest on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine NameTest. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-04-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 按名称筛选节点。本例并排记录每次查询返回的条目数量和内容，跟踪 NameTest 在不同输入上的结果。"
---

The first query is `let $e := <a attr1 = "abc1"/> return exists($e/self::Q{}*)`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "let $e := <a attr1 = \"abc1\"/> \n      return exists($e/self::Q{}*)",
            "declare variable $var := <elem xml:space=\"preserve\"/>; string(($var/@xml:*)[1])",
            "let $var := <a attr1 = \"abc1\"><b attr2 = \"abc2\">context2</b></a> return fn:node-name(exactly-one($var/b))"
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
  xs:string = [preserve]
items = 1
  xs:QName = [b]
```

Identify whether the result is a node, an atomic value or a container before serializing. The string value drops part of its structure. Assert names, namespaces or children directly on the original result when those matter.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/NameTest.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/NameTest.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating AxisStep.ancestor-or-self on concrete sequences in Java](/blog/java-xquery-prod-axisstep-ancestor-or-self/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`let $e := <a attr1 = "abc1"/> return exists($e/self::Q{}*)` and query 2 each yield one item, yet the type changes from `xs:boolean` to `xs:string`. I would read the type before calling `getStringValue()`. Once only the text remains, the caller has to guess.

## A question to consider

If the caller accepts only `xs:boolean`, how should it handle the `xs:string` returned by `declare variable $var := <elem xml:space="preserve"/>; string(($var/@xml:*)[1])`?
