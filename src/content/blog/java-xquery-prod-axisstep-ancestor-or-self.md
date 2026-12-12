---
title: "Evaluating AxisStep.ancestor-or-self on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine AxisStep.ancestor-or-self. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-04-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 沿 XML 树选择节点。本例并排记录每次查询返回的条目数量和内容，跟踪 AxisStep.ancestor-or-self 在不同输入上的结果。"
---

The first query is `<a> <b c=""> <c/> </b> <d/> </a>//count(ancestor-or-self::*)`.

Read the `items` lines first. The item counts, in order, are 4, 1 and 3. The brackets around each value make an empty string visible in the log.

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
            "<a> <b c=\"\"> <c/> </b> <d/> </a>//count(ancestor-or-self::*)",
            "count(<a> <b c=\"\"> <c/> </b> <d/> </a>/b/c/(ancestor-or-self::*))",
            "1, (attribute name {\"content\"}/ancestor-or-self::node() instance of attribute(name)), 1"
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
items = 4
  value = [1]
  value = [2]
  value = [3]
  value = [2]
items = 1
  value = [3]
items = 3
  value = [1]
  value = [true]
  value = [1]
```

Track the current sequence and the action applied to each item. Filtering or expansion can change positions. Inspect the sequence immediately before and after that step.

The queries come from the pinned QT3 cases below. I also checked their supplied result assertions.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/AxisStep.ancestor-or-self.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/AxisStep.ancestor-or-self.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating LetClause on concrete sequences in Java](/blog/java-xquery-prod-letclause/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
The first run returns `["1", "2", "3", "2"]` as displayed strings and the second returns `["3"]`. I would pass both to the Java consumer and check whether taking the first item, joining strings or counting changes the intended meaning.

## A question to consider
If the consumer stores one string, which type, ordering or cardinality information must it keep to recover the distinction in this example?
