---
title: "Evaluating for-each on concrete sequences in Java"
description: "Start with for-each((4, 5, 6), [(), (), (), \"four\", \"five\", \"six\"]) on Java 17. Saxon-HE 12.5 returns these item counts in order — 3, 6, 3. Never let the first result count the rest of the queue."
pubDate: 2026-07-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 for-each((4, 5, 6), [(), (), (), \"four\", \"five\", \"six\"]) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 3、6、3 项。别让第一条结果替后面的队伍报人数。"
---

The first query is `for-each((4, 5, 6), [(), (), (), "four", "five", "six"])`.

Read the `items` lines first. The item counts, in order, are 3, 6 and 3. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "for-each((4, 5, 6), [(), (), (), \"four\", \"five\", \"six\"])",
            "for-each((\"john\", \"mary\", \"jane\", \"anne\", \"peter\", \"ian\"), function($x){upper-case($x)})",
            "for-each((\"john\", \"mary\", \"jane\", \"anne\", \"peter\", \"ian\"), function($x){$x[contains(., 'e')]})"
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
items = 3
  xs:string = [four]
  xs:string = [five]
  xs:string = [six]
items = 6
  xs:string = [JOHN]
  xs:string = [MARY]
  xs:string = [JANE]
  xs:string = [ANNE]
  xs:string = [PETER]
  xs:string = [IAN]
items = 3
  xs:string = [jane]
  xs:string = [anne]
  xs:string = [peter]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/for-each.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/for-each.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating compare on concrete sequences in Java](/blog/java-xquery-fn-compare/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

A caller taking only the first item from `for-each((4, 5, 6), [(), (), (), "four", "five", "six"])` would keep `four`. This run produced 3 items and ended with `six`. An assertion on the first value alone could let 2 missing items go unnoticed.

## A question to consider

Consider the group that starts with `for-each((4, 5, 6), [(), (), (), "four", "five", "six"])`. How would you test all 3 items in result 1 for both omissions and changes in order?
