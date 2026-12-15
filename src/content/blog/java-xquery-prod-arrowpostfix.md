---
title: "Evaluating ArrowPostfix on concrete sequences in Java"
description: "The counts look like copy and paste. Open the results before deciding. Start with \"Tu\" => (map{\"Mo\": \"Monday\", \"Tu\": \"Tuesday\"})(). Saxon-HE 12.5 returns one item per query with these values in order — \"Tuesday\" → \"first\" → \"$3\"."
pubDate: 2026-07-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
summaryZh: "单看数量像复制粘贴，展开内容再判断。从 \"Tu\" => (map{\"Mo\": \"Monday\", \"Tu\": \"Tuesday\"})() 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"Tuesday\" → \"first\" → \"$3\"。"
---

The first query is `"Tu" => (map{"Mo": "Monday", "Tu": "Tuesday"})()`.

## Run the queries on the JVM
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "\"Tu\" => (map{\"Mo\": \"Monday\", \"Tu\": \"Tuesday\"})()",
            "(\"first\",\"second\",\"third\",\"fourth\")=>head()",
            "let $usd := \"$\" => concat(?) return $usd(3)"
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
items = 1
  xs:string = [Tuesday]
items = 1
  xs:string = [first]
items = 1
  xs:string = [$3]
```

Check the expression separately from the conversion back to Java. Establish the required ordering and item count at the query level before choosing a scalar, a list or an optional field for the business object.

## Sources and further reading
- [2025-10-28 · W3C QT3 · prod/ArrowPostfix.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/ArrowPostfix.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Evaluating CompTextConstructor on concrete sequences in Java](/blog/java-xquery-prod-comptextconstructor/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`"Tu" => (map{"Mo": "Monday", "Tu": "Tuesday"})()` returns a string. Its value `Tuesday` contains 7 Unicode code points. I would record that length separately from `items = 1`, which counts items in the sequence.

## A question to consider

Would `string-length` and `count` agree for `Tuesday`? Try the comparison again with an empty string.
