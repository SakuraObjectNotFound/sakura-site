---
title: "Choosing a classifier threshold when mistakes have a price"
description: "Read precision, coverage, calibration and review cost from one shadow evaluation."
pubDate: "2026-12-22"
updatedDate: "2026-12-27"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Decision Models", "AI News", "langchain4j"]
draft: false
summaryZh: "把精确率、覆盖率、校准和人审成本放进同一份影子评估。"
---

Of a hundred tickets, those scoring above a cutoff go straight through. A reviewer checks the rest. Assume reviewers catch every error, each check costs 2 and each mistaken approval costs 20. Does raising the cutoff save money?

A approves 80 tickets automatically and gets 4 wrong. It costs 20 × 2 + 4 × 20 = 120. B approves 60 and gets 1 wrong. It costs 40 × 2 + 1 × 20 = 100. B spends 40 more on reviews and saves 60 on mistakes. At 10 per mistake, those three avoided errors save only 30. A comes out 10 ahead.

At what price per error would the two policies tie? Let the loss per error be L. A costs 40 + 4L and B costs 80 + L. They break even at L = 40/3, about 13.33. An estimate between 12 and 15 straddles that point, so it cannot identify a consistently cheaper policy.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-decision-coverage`, run `java DecisionCoverage.java` and compare the result with `expected.txt`. The archive contains the six examples labelled with source paths. For the final exercise on setting review thresholds, use your own labelled tickets and include scores exactly on each boundary.

<span id="case-java-decision-coverage"></span>

## Fewer tickets can still take longer

Four morning reviews take two minutes each. Only two afternoon reviews arrive, but each requires nine minutes with supporting records. Each shift has twelve reviewer minutes available. Predict the backlog before running the example.

```java
import java.util.*;

public class DecisionCoverage {
  static long workload(List<String> decisions) {
    return decisions.stream().filter("review"::equals).count();
  }

  public static void main(String[] args) {
    var actual1 = workload(List.of("review", "accept", "review"));
    if (!Objects.equals(actual1, 2L)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = workload(List.of("accept"));
    if (!Objects.equals(actual2, 0L)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    long backlog = 0;
    for (int[] shift : new int[][]{{4,2}, {2,9}, {1,3}}) {
        long count = workload(java.util.Collections.nCopies(shift[0], "review"));
        long minutes = count * shift[1];
        backlog = Math.max(0, backlog + minutes - 12);
        System.out.println(count + " " + minutes + " " + backlog);
    }
  }
}
```

```text
2
0
4 8 0
2 18 6
1 3 0
```

The columns show arrivals, incoming minutes and unfinished minutes. Four unused morning minutes expire. Six minutes spill into the third shift, which clears them along with three new minutes. A daily capacity of 36 exceeds demand of 29 and still permits a queue.

This estimate allows work to carry over. If each case needs uninterrupted attention from one person, keep individual durations and arrival times, simulate the schedule and inspect the oldest waiting case.

Complete example · `java-decision-coverage/DecisionCoverage.java`

<span id="case-java-decision-precision"></span>

## How a balanced audit can understate precision

Of a thousand accepted tickets, nine hundred are routine and one hundred exceptional. A random sample of ten from each finds zero and two mistakes respectively. Can the pooled ninety percent stand in for all accepted tickets?

```java
double routine = precision(10, 0).orElseThrow();
double special = precision(8, 2).orElseThrow();
double estimate = (900 * routine + 100 * special) / 1000;
System.out.println(precision(18, 2).orElseThrow());
System.out.println(estimate);
System.out.println(precision(0, 0).isPresent());
```

**Lines 3–5 of the full output**

```text
0.9
0.98
false
```

Exceptional cases make up half the sample and a tenth of traffic. Weighting by accepted volume projects 900 correct routine decisions and 80 correct exceptional ones. The resulting 98 percent is a point estimate. A perfect sample of ten still allows mistakes in the population.

Report accepted, reviewed and mistaken counts per stratum. Keep unsampled strata missing and collect more labels. To study missed approvals you also need a separate sample of rejected cases.

Complete example · `java-decision-precision/DecisionPrecision.java`

<span id="case-java-decision-cost"></span>

## The price of six extra rejections

On the same labeled cases the lenient policy makes three false accepts and two false rejects. The strict one makes one and eight. It makes more errors overall. At what relative cost does the preferred policy change?

```java
System.out.println(cost(3, 2) + " " + cost(1, 8));
for (long price : new long[]{2, 3, 4}) {
    long loose = 3 * price + 2;
    long strict = price + 8;
    System.out.println(price + " " + (loose - strict));
}
```

**Lines 3–6 of the full output**

```text
17 13
2 -2
3 0
4 2
```

Measure costs in units of one false rejection. Tightening the policy saves two false accepts and adds six false rejects. The difference is twice the price minus six. Three breaks even. At the original fivefold price the strict policy saves four units.

Ask each team for a plausible cost range and replay the same cases. If the range spans three, report both error counts. A single total at one price hides the reversal.

Complete example · `java-decision-cost/DecisionCost.java`

<span id="case-java-decision-brier"></span>

## Three forecasts average 50 percent. Which should we trust?

I split ten tickets equally between two intake forms. One ticket on the new form and four on the old form actually need escalation. A predicts 0.5 throughout. B gives the groups 0.8 and 0.2 respectively. Both average 50 percent. Would I staff the two queues on that basis?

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

**Lines 3–5 of the full output**

```text
0.5 0.25
0.8 0.52
0.2 0.16
```

For each ticket `brier` takes the predicted probability, subtracts the outcome (1 for escalation, 0 otherwise) and squares the difference. The columns show the probability on the new form and the average error over ten tickets.

Take the second row. Four tickets on the new form need no escalation, each costing (0.8 − 0)² = 0.64. Four on the old form need escalation, each costing (0.2 − 1)² = 0.64. The remaining two cost 0.04 each. Divide the total of 5.2 by ten to get the displayed 0.52. Swap the probabilities between forms and the average falls to 0.16.

The third row deliberately borrows the observed rates from this batch. For a real comparison I would freeze the forecasts, score next week's tickets and report how many outcomes are still missing. Fitting and grading on these ten tickets would give the contestant the answer sheet.

Complete example · `java-decision-brier/DecisionBrier.java`

<span id="case-java-decision-stratify"></span>

## A morning sample misses an afternoon failure

Morning and afternoon each have four tickets in the same category order. A release lands at noon and every afternoon decision deserves scrutiny. Can a report that stores class totals tell whether the sample crossed the release?

```java
var am = List.of("yes","no","yes","no");
var day = new ArrayList<>(am);
day.addAll(am);
System.out.println(sample(day, 2));
System.out.println(sample(am, 2));
for (int start : new int[]{0, 4}) {
    System.out.println(start + " " + sample(day.subList(start, start + 4), 1));
}
```

**Lines 3–6 of the full output**

```text
[yes, no, yes, no]
[yes, no, yes, no]
0 [yes, no]
4 [yes, no]
```

Input order fills both quotas in the first four rows. Removing the afternoon changes nothing in the first report. Taking one case per class in each half day uses the same four reviews and covers both releases.

To estimate an error rate, randomize within each stratum and retain ticket IDs, seed and population sizes. Splitting by time gives coverage but still favors early arrivals within each window.

Complete example · `java-decision-stratify/DecisionStratify.java`

<span id="case-java-decision-shadow"></span>

## The shadow agrees on everything it saw

Production handles three tickets. The shadow returns two, including one without a live counterpart. The report claims zero disagreements. Add coverage and a human label for the single ticket both systems handled.

```java
var live = Map.of("a","send", "b","hold", "c","send");
var shadow = Map.of("a","send", "d","hold");
var common = new TreeSet<>(live.keySet());
common.retainAll(shadow.keySet());
System.out.println(disagree(live, shadow));
System.out.println(common.size() + "/" + live.size());
System.out.println(disagree(Map.of("a","hold"), shadow));
```

**Lines 3–5 of the full output**

```text
0
1/3
1
```

Only a is paired. Both versions choose send while the reviewer says hold. The shadow misses b and c, and d lacks a live partner. Zero disagreement conceals one-third coverage and a shared mistake on the only comparable case.

Report reasons for missing pairs, disagreement among pairs and audited accuracy separately. If the intersection is empty, mark the comparison unavailable and check identifiers and collection windows.

Complete example · `java-decision-shadow/DecisionShadow.java`

<span id="case-release-lab-decision-threshold-review"></span>

## A review band for probabilistic routing

LangChain4j 1.21.0 introduced the experimental DecisionModel for typed answers with probabilities. Routing a support ticket also requires deciding which mistakes are acceptable. [langchain4j/langchain4j 1.21.0 · 2026-10-02](https://github.com/langchain4j/langchain4j/releases/tag/1.21.0)

### A sample on each side of the review band

Saved predictions will do. Divide tickets with human labels into two groups. In the first group, sort by the probability assigned to the selected destination. Count tickets and mistakes in each band and choose a cutoff. Reserve the second group for testing.

Suppose the rule is “route automatically at 0.80 or higher”. Try two test tickets scoring 0.79 and 0.80. The first goes to a reviewer and the second just qualifies. Raise the cutoff slightly and 0.80 needs review too. Check its human label. Did that extra review catch a mistake? Count reviews and incorrect automatic decisions across the whole test group to fill in the opening calculation.

The coding exercise puts a price on alarms. A score at or above the cutoff triggers one. A false alarm costs 1 and a missed alarm costs 4. Watch the two middle cases. The 0.5 case is harmless and the 0.4 case needs an alarm. Set the cutoff to 0.5 and you pay for both mistakes. Lower it to 0.4 and both alarms sound, leaving just the false alarm to pay for. The other two cases are correct both times. If your first total is 4, check which side of the line got the score of exactly 0.5.

## Sources

- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)
- [Google · Precision & recall](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)
- [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)
- [scikit-learn · Brier score loss](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html)
- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)

## Reflection

At 20 per mistake, B saves 20 and adds 20 tickets to the review queue. I’d check how many can still get through today. The spreadsheet closes neatly at five. The queue has other plans.

## A question to consider

A mistaken refund costs ten times as much as a bad address change. You have time for ten extra reviews. Which tickets would you pick first, and what else would you want to know?
