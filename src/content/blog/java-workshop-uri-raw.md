---
title: "Keeping escaped path data in a download URL"
description: "The percent signs in a download URL have a job to finish. An object key can contain an encoded slash. Its spelling matters when deciding where a path segment ends."
pubDate: 2026-03-17
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## Two apparently identical paths disagree

An album uses a slash within one logical image name. Another image lives under an actual subdirectory. A log containing only decoded paths makes the requests look like duplicates.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (String s : new String[]{"/x%2Fy", "/x/y", "/x%252Fy"}) {
    var u = URI.create(s);
    int segments = u.getRawPath().substring(1).split("/", -1).length;
    System.out.println(segments + " " + u.getRawPath() + " " + u.getPath());
}
```

**Additional output**

```text
1 /x%2Fy /x/y
2 /x/y /x/y
1 /x%252Fy /x%2Fy
```

The first two decoded labels match while their segment counts differ. In the third row the percent sign is itself encoded. After one pass the visible %2F belongs to the data. Repeated decoding would collapse all three cases.

I split the raw path before interpreting each segment. For integration testing I follow these three values from a client to a test service, checking where a proxy or framework first changes their representation.

## Sources and further reading

- [Java SE 17 · URI](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/URI.html)
- [Telling a literal plus from a form-encoded space](/blog/java-workshop-url-form/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Parsing whole counts stored with decimal zeros](/blog/java-workshop-decimal-exact/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Keeping the original spelling beside a decoded path makes key mismatches easier to trace.

## A question to consider

Decode before splitting on slashes. How many extra segments appear in the first path?
