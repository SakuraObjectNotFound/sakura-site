---
title: "Evaluating TreatExpr on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine TreatExpr. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-10-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 声明表达式所需类型。本例并排记录每次查询返回的条目数量和内容，跟踪 TreatExpr 在不同输入上的结果。"
---

The first query is `(remove((5, 1e0), 2) treat as xs:integer) eq 5`.

Read the `items` lines first. The item counts, in order, are 1, 1 and 5. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(remove((5, 1e0), 2) treat as xs:integer) eq 5",
            "count((1 to 10)[. mod 2 = 0] treat as xs:integer+)",
            "(1 to 10)[. mod 2 = 0] treat as xs:integer*"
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
  value = [5]
items = 5
  value = [2]
  value = [4]
  value = [6]
  value = [8]
  value = [10]
```

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

The queries come from the pinned QT3 cases below. I also checked their supplied result assertions.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/TreatExpr.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/TreatExpr.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating ValueComp on concrete sequences in Java](/blog/java-xquery-prod-valuecomp/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
The first run returns `["true"]` as displayed strings and the second returns `["5"]`. I would pass both to the Java consumer and check whether taking the first item, joining strings or counting changes the intended meaning.

## A question to consider
If the consumer stores one string, which type, ordering or cardinality information must it keep to recover the distinction in this example?
