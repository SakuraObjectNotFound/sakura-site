---
title: "Score binary probability forecasts with the Brier rule"
description: "“Ninety percent sure” sounds impressive. Time to settle up. A binary probability forecast states both direction and confidence. Square its distance from the observed zero or one, then average over a fixed set. Lower is better."
pubDate: "2026-11-24"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Decision Models"]
summaryZh: "每次都说「九成把握」，月底可以算总账了。概率预测要同时看方向和信心。对单个二分类样本计算预测概率与 0 或 1 的平方差，在固定样本集上取均值，越低越好。"
---

> Series date 2026-11-24. Written and first posted on 12 December 2026.

The log contains a prediction of 0.75. Scoring has to wait until the outcome is known. Pair that one forecast with each possible outcome and the two squared errors show exactly how much confidence cost.

## Run the experiment

Save the example as `DecisionBrier.java` and run `java DecisionBrier.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class DecisionBrier {
  static double brier(double p, boolean yes) {
    if (!(p >= 0 && p <= 1)) throw new IllegalArgumentException();
    double d = p - (yes ? 1 : 0);
    return d * d;
  }

  public static void main(String[] args) {
    var actual1 = brier(0.75, true);
    if (!Objects.equals(actual1, 0.0625)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = brier(0.75, false);
    if (!Objects.equals(actual2, 0.5625)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
0.0625
0.5625
```

The same forecast of 0.75 scores 0.0625 on a positive outcome and 0.5625 on a negative outcome.

## Three forecasts average 50 percent. Which should we trust?

I split ten tickets equally between two intake forms. One ticket on the new form and four on the old form actually need escalation. A predicts 0.5 throughout. B gives the groups 0.8 and 0.2 respectively. Both average 50 percent. Would I staff the two queues on that basis?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (double p : new double[]{0.5, 0.8, 0.2}) {
    double loss = 0;
    for (int i = 0; i < 5; i++) {
        loss += brier(p, i == 0);
        loss += brier(1 - p, i < 4);
    }
    System.out.printf(Locale.ROOT, "%.1f %.2f%n", p, loss / 10);
}
```

**Additional output**

```text
0.5 0.25
0.8 0.52
0.2 0.16
```

The first column names the probability on the new form. The second row puts its confidence in the wrong group. Eight errors cost 0.64 each and two cost 0.04 each, giving 5.2 in total. Swap the probabilities and total loss falls to 1.6. All three forecasts have the same overall mean. The pairing carries the information.

The third row deliberately borrows the observed rates from this batch. For a real comparison I would freeze the forecasts, score next week's tickets and report how many outcomes are still missing. Fitting and grading on these ten tickets would give the contestant the answer sheet.

## Dated sources

- [scikit-learn · Brier score loss](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html)
- [Measure precision among automatically accepted items](/blog/java-decision-precision/)
- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## Reflection

Give a wrong prediction confidence of 0.6 and then 0.99. Squared error makes unjustified certainty more expensive.

## A question to consider

Why might a good mean score conceal a poorly calibrated probability band?
