---
title: "Evaluating EQName on concrete sequences in Java"
description: "Start with for $Q{}T in 1 to 5 return $Q{  }T + $T on Java 17. Saxon-HE 12.5 returns these item counts in order — 5, 1, 1. How many pockets will these results need?"
pubDate: 2026-07-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "从 for $Q{}T in 1 to 5 return $Q{  }T + $T 开始，Saxon-HE 12.5 在 Java 17 上依次返回 5、1、1 项。结果到底要用几只口袋装？"
---

The first query is `for $Q{}T in 1 to 5 return $Q{  }T + $T`.

Read the `items` lines first. The item counts, in order, are 5, 1 and 1. The brackets around each value make an empty string visible in the log.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "for $Q{}T in 1 to 5 return $Q{  }T + $T",
            "let $Q{%7D}a := 12, $Q{}b := 13\n         return $Q{%7D}a + $b",
            "let $f := function($Q{''}a, $Q{http:}a) { $Q{''}a + $Q{http:}a }\n         return $f(15, 27)"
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
items = 5
  xs:integer = [2]
  xs:integer = [4]
  xs:integer = [6]
  xs:integer = [8]
  xs:integer = [10]
items = 1
  xs:integer = [25]
items = 1
  xs:integer = [42]
```

Identify whether the result is a node, an atomic value or a container before serializing. The string value drops part of its structure. Assert names, namespaces or children directly on the original result when those matter.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/EQName.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/EQName.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating StepExpr on concrete sequences in Java](/blog/java-xquery-prod-stepexpr/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

A caller taking only the first item from `for $Q{}T in 1 to 5 return $Q{  }T + $T` would keep `2`. This run produced 5 items and ended with `10`. An assertion on the first value alone could let 4 missing items go unnoticed.

## A question to consider

Consider the group that starts with `for $Q{}T in 1 to 5 return $Q{  }T + $T`. How would you test all 5 items in result 1 for both omissions and changes in order?
