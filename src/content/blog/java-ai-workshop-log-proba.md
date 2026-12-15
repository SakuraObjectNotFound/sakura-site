---
title: "Turning mean negative log likelihood into perplexity"
description: "Perplexed by the perplexity dashboard? An evaluator emits mean negative natural-log likelihood per scored token. Exponentiation checks the direction of the perplexity transformation."
pubDate: 2026-07-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "屏幕上的困惑度把你也看困惑了？评估器输出每个计分词元的平均自然对数损失。取指数后可以核对困惑度面板的变换方向。"
---

Archive date 2026-07-30. First published on 2026-12-12.

An evaluator emits mean negative natural-log likelihood per scored token. Exponentiation checks the direction of the perplexity transformation.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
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

## Check the output

```text
1.00
2.00
4.00
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Measuring inter-token decoding throughput](/blog/java-ai-workshop-decode-tps/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Perplexities from different tokenizers have different denominators. Align the definition of a scored token before ranking systems.

## A question to consider

If the loss uses base-two logarithms, how would you recover a perplexity of two for the second case?
