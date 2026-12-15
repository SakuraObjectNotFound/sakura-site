---
title: "Counting complete frames in unpadded audio"
description: "A half-full window would like credit for a whole frame. The window holds 400 samples with a hop of 160 and keeps complete frames. One extra full hop admits another frame."
pubDate: 2026-09-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "音频还剩半个窗口，也想算一帧？窗口长 400 个采样点、步长 160，只保留完整窗口。边界正好多出一个步长时，帧数才会再增加。"
---

Archive date 2026-09-03. First published on 2026-12-12.

The window holds 400 samples with a hop of 160 and keeps complete frames. One extra full hop admits another frame.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"399","400","560"}) {
            System.out.println(Math.max(0, Integer.parseInt(s)<400 ? 0 : 1+(Integer.parseInt(s)-400)/160));
        }
    }
}
```

## Check the output

```text
0
1
2
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Estimating payload bytes per embedding](/blog/java-ai-workshop-embedding-bytes/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Centred padding requires a different count. Record the frontend configuration with the model.

## A question to consider

Why do the 159 extra samples between lengths 400 and 559 still leave you one frame short of two?
