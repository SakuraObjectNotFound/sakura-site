---
title: "Evaluating format-integer on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine format-integer. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-02-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 格式化整数。本例并排记录每次查询返回的条目数量和内容，跟踪 format-integer 在不同输入上的结果。"
---

The first query is `string-join(for $i in 1 to 4 return format-integer($i, 'a'))`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "string-join(for $i in 1 to 4 return format-integer($i, 'a'))",
            "string-join(for $i in 1 to 4 return format-integer($i, 'A'))",
            "format-integer(1500000, '0,000')"
        };
        for (String query : queries) {
            var result = compiler.compile(query).load().evaluate();
            System.out.println("items = " + result.size());
            for (var item : result) {
                System.out.println("  value = [" + item.getStringValue() + "]");
            }
        }
    }
}
```

## Compare cardinality and order

```text
items = 1
  value = [abcd]
items = 1
  value = [ABCD]
items = 1
  value = [1,500,000]
```

Preserve whitespace and Unicode spelling when reproducing the input. Browsers and log viewers may collapse whitespace. The printed brackets expose start and end boundaries.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/format-integer.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/format-integer.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating format-time on concrete sequences in Java](/blog/java-xquery-fn-format-time/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
The first run returns `["abcd"]` as displayed strings and the second returns `["ABCD"]`. I would pass both to the Java consumer and check whether taking the first item, joining strings or counting changes the intended meaning.

## A question to consider
The first result prints as `abcd`. Would an `xs:string` with the same spelling pass a text comparison? How could `instance of` check the original type?
