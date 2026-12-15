---
title: "Evaluating filter on concrete sequences in Java"
description: "Start with filter((12, 4, 46, 23, -8), function($x){$x gt 10}) on Java 17. Saxon-HE 12.5 returns these item counts in order — 3, 2, 3. Items line up at the exit. Which round needs extra chairs?"
pubDate: 2026-04-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 filter((12, 4, 46, 23, -8), function($x){$x gt 10}) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 3、2、3 项。条目排着队出来，哪一轮得加凳子？"
---

The first query is `filter((12, 4, 46, 23, -8), function($x){$x gt 10})`.

Read the `items` lines first. The item counts, in order, are 3, 2 and 3. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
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
  xs:integer = [12]
  xs:integer = [46]
  xs:integer = [23]
items = 2
  xs:integer = [4]
  xs:integer = [6]
items = 3
  xs:string = [apple]
  xs:string = [apricot]
  xs:string = [advocado]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/filter.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/filter.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating minutes-from-duration on concrete sequences in Java](/blog/java-xquery-fn-minutes-from-duration/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

A caller taking only the first item from `filter((12, 4, 46, 23, -8), function($x){$x gt 10})` would keep `12`. This run produced 3 items and ended with `23`. An assertion on the first value alone could let 2 missing items go unnoticed.

## A question to consider

Consider the group that starts with `filter((12, 4, 46, 23, -8), function($x){$x gt 10})`. How would you test all 3 items in result 1 for both omissions and changes in order?
