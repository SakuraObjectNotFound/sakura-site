---
title: "How many requests will fit? From padding to the KV cache"
description: "Work through a mixed batch and account for useful tokens, attention, cache pages and a memory floor."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI Engineering"]
draft: false
summaryZh: "用同一批长短请求，分别算出有效词元、注意力范围、缓存页和显存下限。"
---

Lay out four emails in rows, one slot per token. Three need 17 slots each and one needs 65. To make a rectangle, add 48 empty slots to each short row. That’s padding. Only 116 of the 4 × 65 = 260 slots hold text. Run the long email separately and the three short ones together and the two batches use 65 + 3 × 17 = 116 slots in all.

While generating a reply the model looks back at earlier tokens. It keeps their computed keys and values for reuse in a key-value (KV) cache. Suppose each email has private pages of 16 slots. A 17-token email needs two pages and a 65-token email needs five. Add up the individual page counts and both arrangements give 2 + 2 + 2 + 5 = 11 pages. If batches run in succession and release pages in between, peak simultaneous use is a separate calculation.

Trim just one token from the long email. Its remaining 64 slots fit exactly on four pages, freeing a whole page.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-ai-workshop-token-occupancy`, run `java Demo.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-ai-workshop-token-occupancy"></span>

## How much evidence fits after reserving an answer?

A 4096-token window has 320 tokens of instructions and formatting, 164 of user input, 1500 of history and a 512-token answer reservation. Retrieval returns three passages in relevance order. Must we discard the last one?

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1024","2048","4096"}) {
            System.out.println(100L * Integer.parseInt(s) / 4096);
        }

        int remaining = 4096 - 320 - 164 - 1500 - 512;
        for (int cost : new int[]{900, 750, 600}) {
            if (cost > remaining) {
                System.out.println("skip " + cost);
                continue;
            }
            remaining -= cost;
            System.out.println("left " + remaining);
        }
    }
}
```

```text
25
50
100
left 700
skip 750
left 100
```

The first three lines express 1024, 2048 and 4096 as percentages of the window. The passage budget starts at `remaining`. After fixed costs we have 1600. The first 900 leaves 700, just 50 short of the second passage’s 750. Skip it and 600 still fits. If the second passage is our only source, trimming 50 from history would let us keep the first two.

Mark indispensable facts and the original question before trimming history. Recount the assembled request with the target tokenizer, including passage titles, citation numbers and separators.

Complete example · `java-ai-workshop-token-occupancy/Demo.java`

<span id="case-java-ai-workshop-pad-waste"></span>

## Two ways to pair four requests

Four requests have lengths 2, 3, 39 and 40. Each batch seats two requests and pads both to the longer length. Once the extremes are at different tables, does the seating of the other two still matter?

```java
for (int[] order : new int[][]{{2,3,39,40}, {2,39,3,40}}) {
    int slots = 0;
    for (int j = 0; j < order.length; j += 2) {
        slots += 2 * Math.max(order[j], order[j + 1]);
    }
    System.out.println(slots + " " + (slots - 84));
}
```

**Lines 4–5 of the full output**

```text
86 2
158 74
```

Useful work stays at 84 tokens. The first arrangement allocates 6 and 80 slots, wasting just two. In the second arrangement each batch has a long request and padding consumes 74 slots. Separating the extremes leaves considerable freedom in the sum of the two maxima.

Set a waiting limit on length buckets. Replay the same arrivals and plot both the padding fraction and the queue times of the slowest tenth of requests. Waiting for a good match has a cost.

Complete example · `java-ai-workshop-pad-waste/Demo.java`

Save the [training exercise](#case-java-ai-workshop-microbatch) for the end. For now, draw two pages of 16 slots each. Once a short message fills all 32 slots, which page takes its 33rd token?

<span id="case-java-ai-workshop-attention-tri"></span>

## Two letters in one window

I packed two messages of lengths three and two into one row. They belong to different readers. The first token of the second message may see only itself. Which cells must disappear from the usual fifteen-cell triangle?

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

**Lines 4–9 of the full output**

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

Complete example · `java-ai-workshop-attention-tri/Demo.java`

<span id="case-java-ai-workshop-kv-size"></span>

## The memory cost of a shared rectangle

Two requests have histories of 512 and 128 tokens. I assume 32 identical layers with no sharing or compression. I compare allocating actual lengths with reserving room for the longer history twice.

```java
long perToken = 2L * 8 * 64 * 2 * 32;
long packed = (512 + 128) * perToken;
long rectangle = 2 * 512 * perToken;
for (long b : new long[]{packed, rectangle, rectangle - packed})
    System.out.println(b / (1L << 20) + " MiB");
```

**Lines 4–6 of the full output**

```text
40 MiB
64 MiB
24 MiB
```

Read `perToken` from left to right. Two arrays, one for keys and one for values. Each layer has 8 KV heads, each storing a key and a value of 64 numbers apiece. At 2 bytes per number across 32 layers, that’s 65,536 bytes per token. Count the heads whose keys and values go into the cache. The number of query heads can differ.

Padding the second request from 128 to 512 reserves 384 extra slots. Multiply 384 by 65,536 bytes and divide by 1,048,576 to convert to MiB. That gives the 24 in the output.

I vary only the shorter history. Stair steps in measured memory suggest checking page size and preallocation. Weights, workspaces and memory retained by the allocator belong on separate lines.

Complete example · `java-ai-workshop-kv-size/Demo.java`

<span id="case-java-ai-workshop-cache-pages"></span>

## One page of tokens spread over four requests

Four requests hold one, one, one and thirteen tokens. The scheduler sees sixteen, exactly one page. I recompute the allocation with private pages and then append the same number of tokens to every request.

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

**Lines 4–7 of the full output**

```text
16 4 48
20 4 44
28 4 36
32 5 48
```

Column three counts reserved empty slots. The final step adds four tokens in total, but the longest request moves from sixteen to seventeen and claims another page. Its neighbors cannot lend it their slack. Rounding the sum hides individual tails.

I retain both the length distribution and active request count. With shared prefixes I count a physical page once and track its references separately, which explains why finishing one request may free no page.

Complete example · `java-ai-workshop-cache-pages/Demo.java`

<span id="case-java-ai-workshop-microbatch"></span>

## Training exercise · The last three microsteps

A microstep carries sixteen samples across replicas. I planned four steps but only three remain. I use a scalar for each step's mean contribution and make the final step larger to expose the normalization choice.

```java
double[] means = {1, 1, 4};
double sum = 0;
for (double g : means) sum += g;
System.out.println(16 * means.length);
System.out.println(sum / 4 + " " + sum / means.length);
System.out.println((16 + 16 + 4 * 4) / 36.0);
```

**Lines 4–6 of the full output**

```text
48
1.5 2.0
1.3333333333333333
```

With forty-eight examples, dividing by four scales the intended mean down to three quarters. The last line shrinks the third step to four examples. Equal step weighting now fails too. Each step contributes sixteen to the numerator, and the total count is thirty-six.

I log the actual example count per update and locate averaging in the training stack. This scalar experiment isolates the denominator. It makes no claim of bitwise equivalence for runs with stochastic layers.

Complete example · `java-ai-workshop-microbatch/Demo.java`

## Sources

- [Java 17 · JLS 15.17.2](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.2)
- [Java 17 · JLS 15.18](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.18)
- [Java 17 · JLS 15.17.1](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.1)
- [PagedAttention · Kwon et al.](https://arxiv.org/abs/2309.06180)

## Reflection

Token 65 gets a whole page to itself. Each short message also has a lone token at the top of its second page. The four of them could comfortably share a table. Pity every table is reserved for a different party.

## A question to consider

Add 15 tokens to each of the three 17-token messages. Leave the long one at 65. Each message gets private pages of 16 slots. Do eleven pages still cover the batch? Try putting all 45 extra tokens into just one of the short messages.
