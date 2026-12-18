---
title: "Turning mean negative log likelihood into perplexity"
description: "An evaluator emits mean negative natural-log likelihood per scored token. Exponentiation checks the direction of the perplexity transformation."
pubDate: 2026-07-30
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "评估器输出每个计分词元的平均自然对数损失。取指数后可以核对困惑度面板的变换方向。"
---

Suppose the correct token always has probability one quarter. Its mean negative log likelihood is ln 4. Exponentiating should recover a perplexity of four.

## Java 17 · `java Demo.java`

```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","0.69314718056","1.38629436112"}) {
            System.out.println(String.format(Locale.ROOT,"%.2f",Math.exp(Double.parseDouble(s))));
        }
    }
}
```

**Output**

```text
1.00
2.00
4.00
```

## Pooling two perplexities

One passage has one scored token and perplexity eight. Another has three and perplexity two. Five and three and a half are tempting answers for the combined report. I return to the quantity that adds across tokens.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
double nll = Math.log(8) + 3 * Math.log(2);
double mean = nll / 4;
System.out.printf(Locale.ROOT, "%.4f %.4f %.4f%n",
    (8 + 2) / 2.0, (8 + 3 * 2) / 4.0, Math.exp(mean));
System.out.printf(Locale.ROOT, "%.4f%n", Math.pow(2, mean / Math.log(2)));
```

**Additional output**

```text
5.0000 3.5000 2.8284
2.8284
```

A simple average weights passages equally. The second answer weights tokens but adds after exponentiation. Pooling the losses gives the fourth root of eight times two cubed, approximately 2.8284. Expressing loss in bits requires the matching base when converting back.

I save total loss, scored token count, tokenizer revision and masking policy. Rounded perplexity alone makes precise aggregation difficult and hides whether the two runs scored comparable units.

## Sources and further reading

- [Transformers · Perplexity](https://huggingface.co/docs/transformers/en/perplexity)
- [Counting ignored labels before reducing a loss](/blog/java-ai-workshop-mask-ignore/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Measuring inter-token decoding throughput](/blog/java-ai-workshop-decode-tps/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Perplexities from different tokenizers have different denominators. Align the definition of a scored token before ranking systems.

## A question to consider

If the loss uses base-two logarithms, how would you recover a perplexity of two for the second case?
