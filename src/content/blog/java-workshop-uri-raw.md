---
title: "Keeping escaped path data in a download URL"
description: "The percent signs in a download URL have a job to finish. An object key can contain an encoded slash. Its spelling matters when deciding where a path segment ends."
pubDate: 2026-03-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "下载地址里的百分号身负重任，先别急着解码。对象存储键里允许编码后的斜杠，读路径时需要知道分隔符是否原本就是斜杠。"
---

Archive date 2026-03-17. First published on 2026-12-12.

An object key can contain an encoded slash. Its spelling matters when deciding where a path segment ends.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.net.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"https://a.invalid/x%2Fy","https://a.invalid/x/y","https://a.invalid/%20"}) {
            System.out.println(URI.create(s).getRawPath());
        }
    }
}
```

## Check the output

```text
/x%2Fy
/x/y
/%20
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Parsing whole counts stored with decimal zeros](/blog/java-workshop-decimal-exact/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Keeping the original spelling beside a decoded path makes key mismatches easier to trace.

## A question to consider

Decode before splitting on slashes. How many extra segments appear in the first path?
