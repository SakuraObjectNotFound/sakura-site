---
title: "Counting visible pairs in causal attention"
description: "The first token has a very exclusive view of itself. Each position in a causal sequence can see itself and preceding tokens. Count the allowed pairs to check a small mask."
pubDate: 2026-11-11
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "坐在第一排的词元只能看自己，最后一排倒是全看见了。长度为 n 的因果序列，每个位置能看见自己和前面的词元。这里计算可见位置对数，用来核对小型掩码。"
---

Archive date 2026-11-11. First published on 2026-12-12.

Each position in a causal sequence can see itself and preceding tokens. Count the allowed pairs to check a small mask.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","3","8"}) {
            System.out.println((long)Integer.parseInt(s)*(Integer.parseInt(s)+1L)/2);
        }
    }
}
```

## Check the output

```text
1
6
36
```

## Two letters in one window

I packed two messages of lengths three and two into one row. They belong to different readers. The first token of the second message may see only itself. Which cells must disappear from the usual fifteen-cell triangle?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
int[] doc = {0, 0, 0, 1, 1};
int visible = 0;
for (int row = 0; row < doc.length; row++) {
    var line = new StringBuilder();
    for (int col = 0; col < doc.length; col++) {
        boolean ok = col <= row && doc[row] == doc[col];
        line.append(ok ? '#' : '.');
        if (ok) visible++;
    }
    System.out.println(line);
}
System.out.println(visible);
```

**Additional output**

```text
#....
##...
###..
...#.
...##
9
```

Rows are queries and columns are possible keys. The first three rows keep six cells. The final two keep one and two. The missing six form a rectangle, two queries in the newer letter times three keys in the older one. A causal mask alone still lets a later message read an earlier message.

With one-based coordinates I check that (4,1) is closed and (5,4) is open. A swapped pair of cells would preserve the total of nine. This test checks visibility. It makes no prediction about how many operations a particular kernel will skip.

## Sources and further reading

- [Allocating whole cache pages for a sequence](/blog/java-ai-workshop-cache-pages/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Estimating bytes for one layer of a KV cache](/blog/java-ai-workshop-kv-size/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Allowed cells in a mask and memory allocated by a runtime are different measurements.

## A question to consider

Which pairs become visible when token nine arrives? Mark them on a nine-by-nine grid.
