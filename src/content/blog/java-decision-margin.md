---
title: "Use a score margin to identify ambiguous cases"
description: "A photo finish may deserve a second look. The runner-up can sit close to a high-scoring winner. Require a ten-point gap on a shared integer scale, then tune that illustrative threshold on labelled cases."
pubDate: "2026-11-12"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Decision Models"]
summaryZh: "冠军只赢了半个鼻尖，值得直接宣布结果吗？第一名得分很高时，第二名也可能紧追。这里使用可比较的整数评分，让第一名至少领先 10 分才自动决策。阈值需要在标注集上重选。"
---

> Series date 2026-11-12. Written and first posted on 12 December 2026.

Billing scores 90 and shipping scores 81. A dispatcher shown only the winning score might send the ticket straight through. Pass both scores to the rule, then change 81 to 80 and see exactly where the decision changes.

## Run the experiment

Save the example as `DecisionMargin.java` and run `java DecisionMargin.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class DecisionMargin {
  static boolean clear(int first, int second) {
    return first >= 0 && first <= 100 && second >= 0 && second <= first && first - second >= 10;
  }

  public static void main(String[] args) {
    var actual1 = clear(90, 81);
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = clear(90, 80);
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
false
true
```

Ninety minus eighty-one misses the margin by one. The exact ten-point boundary distinguishes inclusive and exclusive thresholds.

## A ten-point lead with a score of twelve

Two classifiers share a router. One often scores in the nineties, while the other rarely reaches twenty. Both winners lead by ten. Try adding an experimental score floor before trusting both decisions.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (int[] pair : new int[][]{{90,80}, {12,2}, {80,90}, {101,70}}) {
    boolean margin = clear(pair[0], pair[1]);
    boolean release = margin && pair[0] >= 60;
    System.out.println(margin + " " + release);
}
```

**Additional output**

```text
true true
true false
false false
false false
```

The first two gaps match. The floor holds back the second. The remaining pairs violate ordering and range, and the original method returns false for both. Treating every false result as uncertainty would hide a reversed ranking inside the normal review queue.

Count malformed inputs separately. Group valid examples by model version, top score and gap, then measure human acceptance in each group. Choose a floor on labeled examples for each model.

## Dated sources

- [Score binary probability forecasts with the Brier rule](/blog/java-decision-brier/)
- 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## Reflection

Try a tie. If the product still requires an automatic choice, document the tie-break and evaluate its bias.

## A question to consider

Can two models share one margin threshold without calibration?
