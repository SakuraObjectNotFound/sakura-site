---
title: "Evaluating for-each-pair on concrete sequences in Java"
description: "How many pockets will these results need? Start with let $in := 1 to 5 return for-each-pair($in, tail($in), function($a, $b){$a+$b}) on Java 17. Saxon-HE 12.5 returns these item counts in order — 4, 5, 2."
pubDate: 2026-05-31
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "结果到底要用几只口袋装？从 let $in := 1 to 5 return for-each-pair($in, tail($in), function($a, $b){$a+$b}) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 4、5、2 项。"
---

The first query is `let $in := 1 to 5 return for-each-pair($in, tail($in), function($a, $b){$a+$b})`.

Read the `items` lines first. The item counts, in order, are 4, 5 and 2. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "let $in := 1 to 5 return for-each-pair($in, tail($in), function($a, $b){$a+$b})",
            "for-each-pair((\"aa\", \"bb\", \"cc\", \"dd\", \"ee\"), (\"AA\", \"BB\", \"cc\", \"dd\", \"EE\"), concat(?, '-', ?))",
            "fn:for-each-pair( (true(), false(), true()), 1 to 3, function($arg1, $arg2) { if ($arg1) then $arg2 else () })"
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
items = 4
  xs:integer = [3]
  xs:integer = [5]
  xs:integer = [7]
  xs:integer = [9]
items = 5
  xs:string = [aa-AA]
  xs:string = [bb-BB]
  xs:string = [cc-cc]
  xs:string = [dd-dd]
  xs:string = [ee-EE]
items = 2
  xs:integer = [1]
  xs:integer = [3]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · fn/for-each-pair.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/for-each-pair.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating round on concrete sequences in Java](/blog/java-xquery-fn-round/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

A caller taking only the first item from `let $in := 1 to 5 return for-each-pair($in, tail($in), function($a, $b){$a+$b})` would keep `3`. This run produced 4 items and ended with `9`. An assertion on the first value alone could let 3 missing items go unnoticed.

## A question to consider

Consider the group that starts with `let $in := 1 to 5 return for-each-pair($in, tail($in), function($a, $b){$a+$b})`. How would you test all 4 items in result 1 for both omissions and changes in order?
