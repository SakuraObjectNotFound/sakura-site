---
title: "Looking up the configuration effective at a timestamp"
description: "A queue of settings waits backstage. Which one is on duty yet? Configuration changes at discrete times. A lookup needs the last key at or before the request."
pubDate: 2026-01-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "配置排了一长队，先问问谁的生效时间已经到了。版本只在几个离散时刻切换，查询时取不晚于请求时刻的最后一个键。"
---

Archive date 2026-01-17. First published on 2026-12-12.

Configuration changes at discrete times. A lookup needs the last key at or before the request.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","3","7"}) {
            System.out.println(new TreeSet<>(List.of(2,3,6)).floor(Integer.parseInt(s)));
        }
    }
}
```

## Check the output

```text
null
3
6
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Normalising accents before indexing a search term](/blog/java-workshop-nfc/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

A lookup before the first record returns null. Route that branch to a deliberate default.

## A question to consider

A request arrives before the first configuration takes effect. How does a missing result differ from using a default?
