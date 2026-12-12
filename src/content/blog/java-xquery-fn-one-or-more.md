---
title: "Evaluating one-or-more on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine one-or-more. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-10-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 约束结果至少有一项。本例并排记录每次查询返回的条目数量和内容，跟踪 one-or-more 在不同输入上的结果。"
---

The first query is `count(one-or-more( (1, 2, 3, "four") )) eq 4`.

Read the `items` lines first. Each query returns 1 item. The brackets around each value make an empty string visible in the log.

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
            "count(one-or-more( (1, 2, 3, \"four\") )) eq 4",
            "fn:one-or-more(xs:nonNegativeInteger(\"0\"))",
            "fn:one-or-more(xs:unsignedShort(\"65535\"))"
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
  value = [0]
items = 1
  value = [65535]
```

Write down the cardinality allowed by the caller, then check the actual type. An empty sequence, one empty string and a boolean false behave differently in later operations even if a UI renders all three as blank.

The queries come from the pinned QT3 cases below. I also checked their supplied result assertions.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/one-or-more.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/one-or-more.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating year-from-date on concrete sequences in Java](/blog/java-xquery-fn-year-from-date/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
The first run returns `["true"]` as displayed strings and the second returns `["0"]`. I would pass both to the Java consumer and check whether taking the first item, joining strings or counting changes the intended meaning.

## A question to consider
If the consumer stores one string, which type, ordering or cardinality information must it keep to recover the distinction in this example?
