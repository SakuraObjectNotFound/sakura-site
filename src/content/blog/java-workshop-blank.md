---
title: "Testing blank form values with nonbreaking spaces"
description: "One of these innocent-looking spaces refuses to break. Pasted whitespace can change a required-field check. Try three strings that look nearly identical."
pubDate: 2026-02-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "看起来都是空格，有一位坚决不肯换行。粘贴的空格会改变必填字段的结果，先用三个肉眼相似的字符串测一次。"
---

Archive date 2026-02-11. First published on 2026-12-12.

Pasted whitespace can change a required-field check. Try three strings that look nearly identical.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{" ","\u2003","\u00a0"}) {
            System.out.println(s.isBlank());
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
- [Telling a literal plus from a form-encoded space](/blog/java-workshop-url-form/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Share these fixtures with the frontend if the product treats nonbreaking spaces as blank.

## A question to consider

Could a run of non-breaking spaces pasted from a web page pass a required-field check? Which characters should your rule cover?
