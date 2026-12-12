---
title: "Evaluating subtract-dates on concrete sequences in Java"
description: "Use Saxon-HE 12.5 on Java 17 to examine subtract-dates. Record the cardinality and contents of each result sequence, then compare the outcomes against the published QT3 cases."
pubDate: 2026-11-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "在 Java 17 中用 Saxon-HE 12.5 日期求差。本例并排记录每次查询返回的条目数量和内容，跟踪 subtract-dates 在不同输入上的结果。"
---

Archive date 2026-11-27. First published on 2026-12-12.

An empty result sequence and a sequence containing one empty string can look alike in a log. Print the item count before each string value. The first query is `xs:date("0001-01-01Z") - xs:date("2005-07-06Z")`.

## Run the queries on the JVM
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:date(\"0001-01-01Z\") - xs:date(\"2005-07-06Z\")",
            "xs:date(\"2000-10-30\") - xs:date(\"1999-11-28\")",
            "xs:date(\"2000-10-30+05:00\") - xs:date(\"1999-11-28Z\")"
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
  value = [-P732132D]
items = 1
  value = [P337D]
items = 1
  value = [P336DT19H]
```

Identify each constructor and any explicit time zone in the expression. Dates, times, month-based durations and second-based durations have different arithmetic. Check a month boundary and a midnight boundary separately.

The queries come from the pinned QT3 cases below. I also checked their supplied result assertions.

## Sources and further reading
- [2025-10-28 · W3C QT3 · op/subtract-dates.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/subtract-dates.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating yearMonthDuration-greater-than on concrete sequences in Java](/blog/java-xquery-op-yearmonthduration-greater-than/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
The first run returns `["-P732132D"]` as displayed strings and the second returns `["P337D"]`. I would pass both to the Java consumer and check whether taking the first item, joining strings or counting changes the intended meaning.

## A question to consider
If the consumer stores one string, which type, ordering or cardinality information must it keep to recover the distinction in this example?
