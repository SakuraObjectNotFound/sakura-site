---
title: "Allocating whole cache pages for a sequence"
description: "One more token can put a whole page on the rent bill. A cache allocates pages of sixteen tokens. Adjacent sequence lengths can differ by a whole allocated page."
pubDate: 2026-10-11
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "多写一个字，缓存可能得再租一整页。缓存以每页 16 个词元分配，相邻长度在页边界上可能相差整页。"
---

Archive date 2026-10-11. First published on 2026-12-12.

A cache allocates pages of sixteen tokens. Adjacent sequence lengths can differ by a whole allocated page.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"16","17","0"}) {
            System.out.println((Integer.parseInt(s)+15L)/16);
        }
    }
}
```

## Check the output

```text
1
2
0
```

## One page of tokens spread over four requests

Four requests hold one, one, one and thirteen tokens. The scheduler sees sixteen, exactly one page. I recompute the allocation with private pages and then append the same number of tokens to every request.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (int extra : new int[]{0, 1, 3, 4}) {
    long used = 0, pages = 0;
    for (int n : new int[]{1, 1, 1, 13}) {
        used += n + extra;
        pages += (n + extra + 15L) / 16;
    }
    System.out.println(used + " " + pages + " " + (pages * 16 - used));
}
```

**Additional output**

```text
16 4 48
20 4 44
28 4 36
32 5 48
```

Column three counts reserved empty slots. The final step adds four tokens in total, but the longest request moves from sixteen to seventeen and claims another page. Its neighbors cannot lend it their slack. Rounding the sum hides individual tails.

I retain both the length distribution and active request count. With shared prefixes I count a physical page once and track its references separately, which explains why finishing one request may free no page.

## Sources and further reading

- [PagedAttention · Kwon et al.](https://arxiv.org/abs/2309.06180)
- [Estimating bytes for one layer of a KV cache](/blog/java-ai-workshop-kv-size/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Measuring prompt occupancy against a context window](/blog/java-ai-workshop-token-occupancy/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

References, prefix sharing and fragmentation affect physical use. This counts logical pages for one sequence.

## A question to consider

Token 17 opens a second page. How many more tokens would open a third?
