---
title: "Averaging two document vectors changes the winner"
description: "Work through MaxSim with two query tokens and three document vectors, then reproduce a ranking reversal in Java."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
tags: ["Engineering","Java","Retrieval","MaxSim"]
featured: false
draft: false
summaryZh: "用两个查询词、三条文档向量手算 MaxSim，再用 Java 复现池化带来的排序翻转。"
---
Two repair notes match a query about a hot battery. In A, one passage matches “battery” and another matches “hot”. A single passage in B helps a little with both. Could we save space by averaging A’s vectors?

[Research on token pooling for multi-vector retrieval](https://huggingface.co/blog/token-pooling) examines how document compression affects matching. The invented coordinates below isolate the order of two operations, taking a maximum and taking a mean.

## Give each query token a choice

Each vector here is a pair of numbers. Give “battery” the pair `(1,0)` and “hot” the pair `(0,1)`. To score “battery” against B’s `(0.6,0.6)`, multiply matching entries and add the products. That dot product is `1 × 0.6 + 0 × 0.6 = 0.6`. Multiplying the second entry by zero leaves just the first. “Hot” picks out the second entry instead.

A offers two rows to choose from. “Battery” takes its 1 from the first row and “hot” its 1 from the second. Add the best score for each word to get the document score.

| Document | Vectors | First maximum | Second maximum | Total |
| --- | --- | ---: | ---: | ---: |
| A | (1,0) and (0,1) | 1 | 1 | 2 |
| B | (0.6,0.6) | 0.6 | 0.6 | 1.2 |

Storing a single mean for A leaves `(0.5,0.5)`. It scores half a point in each column. B keeps its 1.2 points and moves into first place.

Save as `PoolRank.java` and run `java PoolRank.java` with JDK 17.

```java
public class PoolRank {
    static double score(double[][] doc) {
        double sum = 0;
        for (int feature = 0; feature < 2; feature++) {
            double best = Double.NEGATIVE_INFINITY;
            for (double[] token : doc) best = Math.max(best, token[feature]);
            sum += best;
        }
        return sum;
    }
    public static void main(String[] args) {
        double[][] a = {{1,0},{0,1}};
        double[][] b = {{0.6,0.6}};
        double[][] mean = {{(a[0][0]+a[1][0])/2, (a[0][1]+a[1][1])/2}};
        System.out.println(score(a) + " " + score(b));
        System.out.println(score(mean) + " " + score(b));
    }
}
```

## Keep the counterexample in your compression tests

The program prints `2.0 1.2` and `1.0 1.2`. Change both components of B to 0.4 and repeat. A still loses a point and keeps first place. Record score changes and the IDs of the top results together.

Our two queries lie on the coordinate axes. For general queries, compute every query-token to document-token dot product first. Match the normalisation order of your production system. For example, pool A first and then normalise both remaining vectors to unit length. Each becomes `(1/√2, 1/√2)` and scores √2 for this query. B’s lead turns into a tie.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `PoolRank.java`

## Reflection

“Battery” on one line, “overheating” on another. I can find both at a glance. To save space I average the two vectors and give the repair note half a point per word. Try explaining that deduction to the technician who took the trouble to write both things down.

## A question to consider

Switch from column means to column maxima. Keep the larger number in each column. A’s first column holds 1 and 0. Try the query (−1, 0). What do you get if you take the best row dot product, then if you take the dot product with the column maxima? Did you need the discarded zero?
