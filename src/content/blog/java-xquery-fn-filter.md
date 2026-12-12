---
title: "Evaluating filter on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine filter. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-04-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 按函数筛选条目。本例并排记录每次查询返回的条目数量和内容，跟踪 filter 在不同输入上的结果。"
---

The first query is `filter((12, 4, 46, 23, -8), function($x){$x gt 10})`.

Read the `items` lines first. The item counts, in order, are 3, 2 and 3. The brackets around each value make an empty string visible in the log.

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
            "filter((12, 4, 46, 23, -8), function($x){$x gt 10})",
            "filter((4, 5, 6), [1, 2, 3, true(), false(), true()])",
            "filter((\"apple\", \"pear\", \"apricot\", \"advocado\", \"orange\"),starts-with(?, \"a\"))"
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
items = 3
  value = [12]
  value = [46]
  value = [23]
items = 2
  value = [4]
  value = [6]
items = 3
  value = [apple]
  value = [apricot]
  value = [advocado]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

The queries come from the pinned QT3 cases below. I also checked their supplied result assertions.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/filter.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/filter.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating minutes-from-duration on concrete sequences in Java](/blog/java-xquery-fn-minutes-from-duration/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
The first run returns `["12", "46", "23"]` as displayed strings and the second returns `["4", "6"]`. I would pass both to the Java consumer and check whether taking the first item, joining strings or counting changes the intended meaning.

## A question to consider
If the consumer stores one string, which type, ordering or cardinality information must it keep to recover the distinction in this example?
