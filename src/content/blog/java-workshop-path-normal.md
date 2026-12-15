---
title: "Collapsing dot segments in resource paths"
description: "A path takes a detour through two dots. Which directory wins? A build manifest refers to the same resource with different relative paths. Collapse dot segments before comparing keys."
pubDate: 2026-05-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "路径拐进两个点，又绕回了哪一层目录？构建清单里出现了指向同一资源的相对路径，先归并点段再比较键。"
---

Archive date 2026-05-08. First published on 2026-12-12.

A build manifest refers to the same resource with different relative paths. Collapse dot segments before comparing keys.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.nio.file.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"a/./b","a/x/../b","a/../c"}) {
            System.out.println(Path.of(s).normalize().toString().replace('\\','/'));
        }
    }
}
```

## Check the output

```text
a/b
a/b
c
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Preserving the final empty field in a delimited row](/blog/java-workshop-csv-tail/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

This is a lexical comparison. Resolving symbolic links requires filesystem information.

## A question to consider

Two inputs yield a/b. If a is a symbolic link to another directory, what can the normalised text tell you about file identity?
