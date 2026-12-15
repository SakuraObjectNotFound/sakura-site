---
title: "Normalising accents before indexing a search term"
description: "An accent sometimes takes a seat of its own. Will search recognize the word? A café name arrives with two Unicode spellings. Compare their normal forms before storing either as a key."
pubDate: 2026-01-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "重音符号有时自己占个座，搜索框能认出老朋友吗？同一个咖啡店名有两种 Unicode 拼法，作为键保存前先比较规范化结果。"
---

Archive date 2026-01-01. First published on 2026-12-12.

A café name arrives with two Unicode spellings. Compare their normal forms before storing either as a key.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.text.Normalizer;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"é","e\u0301","e"}) {
            System.out.println(Normalizer.normalize(s,Normalizer.Form.NFC).equals("é"));
        }
    }
}
```

## Check the output

```text
true
true
false
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Canonical normalisation collapses equivalent spellings. Accent removal is a separate search decision.

## A question to consider

Should a search for an unaccented letter find its accented counterpart? How far does NFC alone get you?
