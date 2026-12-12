---
title: "Evaluating GeneralComp.eq on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine GeneralComp.eq. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-02-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 对两个序列做一般比较。本例并排记录每次查询返回的条目数量和内容，跟踪 GeneralComp.eq 在不同输入上的结果。"
---

The first query is `(<a>10000</a>) = (<a>10000</a>,<b>50000</b>)`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(<a>10000</a>) = (<a>10000</a>,<b>50000</b>)",
            "xs:untypedAtomic(\"1\") = xs:NCName(\"string\")"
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
  value = [true]
items = 1
  value = [false]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/GeneralComp.eq.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/GeneralComp.eq.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating ContextItemExpr on concrete sequences in Java](/blog/java-xquery-prod-contextitemexpr/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
The first run returns `["true"]` as displayed strings and the second returns `["false"]`. I would pass both to the Java consumer and check whether taking the first item, joining strings or counting changes the intended meaning.

## A question to consider
The first result prints as `true`. Would an `xs:string` with the same spelling pass a text comparison? How could `instance of` check the original type?
