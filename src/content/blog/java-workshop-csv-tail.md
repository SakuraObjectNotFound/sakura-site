---
title: "Preserving the final empty field in a delimited row"
description: "The last column is empty and still expects to be counted. A device export has three fixed columns. The last column keeps its position when empty. Fields in this format contain neither commas nor quotes."
pubDate: 2026-05-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "最后一列什么也没填，可它也占一个名额。设备导出行有固定三列，最后一列空值也要占位。本例约定字段中没有逗号或引号。"
---

Archive date 2026-05-02. First published on 2026-12-12.

A device export has three fixed columns. The last column keeps its position when empty. Fields in this format contain neither commas nor quotes.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"a,b,","a,,",",,"}) {
            System.out.println(s.split(",",-1).length);
        }
    }
}
```

## Check the output

```text
3
3
3
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Counting lines in a multiline note](/blog/java-workshop-lines/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

A negative split limit preserves trailing fields. Quoted CSV calls for a parser that understands quoting.

## A question to consider

Why keep three fields in a row containing just two commas? How should an empty final field differ from an absent one in storage?
