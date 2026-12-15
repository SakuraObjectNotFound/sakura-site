---
title: "Telling a literal plus from a form-encoded space"
description: "A plus sign walks into a form and comes out dressed as a space. A search form accepts both C++ and phrases with spaces. Decode at the layer that owns the form encoding."
pubDate: 2026-02-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "加号到了表单里，有时会换装成空格。搜索表单同时能输入 C++ 和带空格的词组，服务端要在正确的层解码。"
---

Archive date 2026-02-02. First published on 2026-12-12.

A search form accepts both C++ and phrases with spaces. Decode at the layer that owns the form encoding.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.net.*;
import java.nio.charset.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"C%2B%2B","red+tea","a%20b"}) {
            System.out.println(URLDecoder.decode(s,StandardCharsets.UTF_8));
        }
    }
}
```

## Check the output

```text
C++
red tea
a b
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Reading unsigned 32-bit IDs from a wire format](/blog/java-workshop-unsigned-id/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

These rules belong to form encoding. A URL path segment has its own escaping semantics.

## A question to consider

What does a literal plus sign decode to in a form, and what does %2B become?
