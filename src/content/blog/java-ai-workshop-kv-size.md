---
title: "Estimating bytes for one layer of a KV cache"
description: "The conversation gets longer and GPU memory asks for an itemized bill. Use one sequence, eight KV heads, 64 elements per head and two bytes per element for keys and values. Vary only the retained history length."
pubDate: 2026-10-19
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "聊得越久，显存越想看一眼账单。一个序列、8 个 KV 头、每头 64 个元素，键和值都用两字节元素。变的只有历史长度。"
---

Archive date 2026-10-19. First published on 2026-12-12.

Use one sequence, eight KV heads, 64 elements per head and two bytes per element for keys and values. Vary only the retained history length.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","128","512"}) {
            System.out.println(2L*8*64*2*Integer.parseInt(s));
        }
    }
}
```

## Check the output

```text
2048
262144
1048576
```

## The memory cost of a shared rectangle

Two requests have histories of 512 and 128 tokens. I assume 32 identical layers with no sharing or compression. I compare allocating actual lengths with reserving room for the longer history twice.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
long perToken = 2L * 8 * 64 * 2 * 32;
long packed = (512 + 128) * perToken;
long rectangle = 2 * 512 * perToken;
for (long b : new long[]{packed, rectangle, rectangle - packed})
    System.out.println(b / (1L << 20) + " MiB");
```

**Additional output**

```text
40 MiB
64 MiB
24 MiB
```

Each token uses 65,536 bytes across layers. The first factor of two counts keys and values, the second counts bytes per element. The shorter request reserves 384 unused slots, accounting for the entire 24 MiB gap. Substituting query heads for KV heads can distort every row.

I vary only the shorter history. Stair steps in measured memory suggest checking page size and preallocation. Weights, workspaces and memory retained by the allocator belong on separate lines.

## Sources and further reading

- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Allocating whole cache pages for a sequence](/blog/java-ai-workshop-cache-pages/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Paging, alignment and unused batch slots can add storage. This calculates one layer's logical payload.

## A question to consider

Scale the 512-token result to 32 layers. How many MiB is that, and what doubles for two independent sequences?
