---
title: "Which queue gets the ticket? Designing a human fallback"
description: "Test labels, voting, score gaps and escalation on a ticket that belongs in two queues."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Structured Output", "Decision Models"]
draft: false
summaryZh: "从允许的标签到分数差和升级条件，用一张混合诉求的工单考验分派规则。"
---

“I was charged but the order says unpaid. Please don’t charge me again.”

Classify that one ticket three times. Billing, billing, refunds. Billing gets two votes. Now cover the original text and hand the next person just the word “billing”. Can they tell what the customer is worried about?

Send another copy without the last sentence. Both may reach billing. Record the explicit request on the first ticket separately and carry it through any transfer. Even on the second, the team still needs to check the authorization record before considering another charge.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-ticket-label`, run `java TicketLabel.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-ticket-label"></span>

## Replay old labels before adding a refund queue

A classifier will move refunds out of general review. Older records contain mixed-case refund labels, an ambiguous return and a blank response. Replay the original labels before changing any assignments.

```java
import java.util.*;

public class TicketLabel {
  static String label(String raw) {
    String s = raw.strip().toLowerCase(Locale.ROOT);
    return Set.of("shipping", "billing").contains(s) ? s : "review";
  }

  public static void main(String[] args) {
    var actual1 = label(" Shipping ");
    if (!Objects.equals(actual1, "shipping")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = label("refund");
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    for (String raw : List.of(" Refund ", "refund", "return", "", "billing")) {
        String normalized = raw.strip().toLowerCase(Locale.ROOT);
        String old = label(raw);
        String proposed = normalized.equals("refund") ? "refund" : old;
        if (!old.equals(proposed)) System.out.println("[" + raw + "] " + old + " -> " + proposed);
    }
  }
}
```

```text
shipping
review
[ Refund ] review -> refund
[refund] review -> refund
```

Only two rows move. Both match refund after case and whitespace normalization. A return could request an exchange, and a blank conveys no intent. Keeping only the old review outcome would make these two candidates impossible to reconstruct.

Measure transitions on an authorized historical sample and manually inspect mistakes in the new queue. Preserve the decision and rule version for closed tickets and display replay results separately.

Complete example · `java-ticket-label/TicketLabel.java`

<span id="case-java-decision-enum"></span>

## Preserving clues when routing falls back

In the previous example the word `Refund` was case-insensitive by agreement. This interface takes single-letter codes and only allows trimming whitespace. `B` and ` B ` both mean billing. Turning `d` into an uppercase code would be a guess. If the review queue fills up, which unfamiliar values account for it?

```java
var unknown = new java.util.TreeMap<String, Integer>();
for (String raw : new String[]{"B", " B ", "d", "R", "R", ""}) {
    String key = raw.strip();
    if (route(key).equals("REVIEW")) {
        unknown.merge(key.isEmpty() ? "(empty)" : key, 1, Integer::sum);
    }
}
System.out.println(unknown);
```

**Line 3 of the full output**

```text
{(empty)=1, R=2, d=1}
```

With surrounding whitespace allowed, both billing codes pass. Lowercase stays unknown so that formatting drift remains visible. Two occurrences make R worth inspecting, though frequency alone cannot give it business meaning.

Count only short code candidates and group free text into an error category. Compare contract versions before adding an alias or queue, and retain the default review path.

Complete example · `java-decision-enum/DecisionEnum.java`

<span id="case-java-decision-rubric"></span>

## Equal totals, opposite verdicts

Review two answers about updating an address. One elegantly names the settings page. The other covers navigation, saving and when the change takes effect in a long sentence. Both are accurate and each earns four points across two dimensions.

```java
record Grade(boolean fact, int coverage, int clarity) {}
for (Grade g : List.of(new Grade(true,1,3), new Grade(true,2,2),
                       new Grade(false,3,3), new Grade(true,4,3))) {
    boolean ok = pass(g.fact(), g.coverage(), g.clarity());
    System.out.println((g.coverage() + g.clarity()) + " " + ok);
}
```

**Lines 3–6 of the full output**

```text
4 false
4 true
6 false
7 false
```

Clarity cannot supply the missing steps in the first answer. The second clears both thresholds. A factual error sinks the six-point answer. Seven exceeds the scale and should go back to grading. The total obscures the reason for each failure.

Have two reviewers independently grade the same examples and examine splits between one and two. Add observable criteria such as whether the answer states when saving takes effect, then grade again.

Complete example · `java-decision-rubric/DecisionRubric.java`

<span id="case-java-decision-votes"></span>

## When one source casts three votes

Three runs consult the same old manual. Two others use a revised guide and a change log. Compare the five votes with an experiment that keeps the first vote from each source. Will the winner change?

```java
var votes = List.of("allow","allow","allow","hold","hold");
var sources = List.of("old","old","old","guide","log");
var first = new LinkedHashMap<String, String>();
for (int j = 0; j < votes.size(); j++) {
    first.putIfAbsent(sources.get(j), votes.get(j));
}
System.out.println(majority(votes));
System.out.println(majority(new ArrayList<>(first.values())));
System.out.println(majority(List.of("allow","hold")));
```

**Lines 3–5 of the full output**

```text
allow
hold
review
```

Counting runs gives the old manual three of five votes. Grouping by source gives hold two of three. A tie has no strict majority. The reversal reveals sensitivity to duplication. Even the guide and change log could share one author.

Send reversals to a reviewer with revisions, effective dates and supporting lines. Surface contradictions within a source. Keeping its first vote is useful for this sensitivity test alone.

Complete example · `java-decision-votes/DecisionVotes.java`

<span id="case-java-decision-margin"></span>

## A ten-point lead with a score of twelve

Two classifiers share a router. One often scores in the nineties, while the other rarely reaches twenty. Both winners lead by ten. Try adding an experimental score floor before trusting both decisions.

```java
for (int[] pair : new int[][]{{90,80}, {12,2}, {80,90}, {101,70}}) {
    boolean margin = clear(pair[0], pair[1]);
    boolean release = margin && pair[0] >= 60;
    System.out.println(margin + " " + release);
}
```

**Lines 3–6 of the full output**

```text
true true
true false
false false
false false
```

The left column tests the original rule. The right also requires a top score of at least 60. The pair 90 and 80 passes both tests. The pair 12 and 2 has the same gap but fails the second. Then 80 appears ahead of 90 and a score of 101 turns up. Catch those last two at input validation. In a queue of ordinary uncertain cases, who would know to investigate a reversed ranking?

Count malformed inputs separately. Group valid examples by model version, top score and gap, then measure human acceptance in each group. Choose a floor on labeled examples for each model.

Complete example · `java-decision-margin/DecisionMargin.java`

<span id="case-java-decision-escalation"></span>

## One cent on either side of the threshold

A teammate wants to check uncertainty first because that reads more naturally. Move the amount to the threshold, flip the uncertainty flag and see which tickets would change queues under that edit.

```java
for (long amount : new long[]{99999, 100000, 100001}) {
    for (boolean unsure : new boolean[]{false, true}) {
        String current = queue(amount, unsure);
        String reordered = unsure ? "review" : queue(amount, false);
        if (!current.equals(reordered)) {
            System.out.println(amount + " " + current + " " + reordered);
        }
    }
}
```

**Lines 3–4 of the full output**

```text
100000 two-reviewers review
100001 two-reviewers review
```

Exactly two of the six combinations change. Both meet the amount condition and the uncertainty condition. Returning early for uncertainty sends a two-reviewer case to ordinary review, including the exact threshold value.

Write an independent test that enforces two reviewers at or above the threshold for either confidence state. Cross any new category with existing conditions and decide which rule takes precedence.

Complete example · `java-decision-escalation/DecisionEscalation.java`

## Sources

- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)
- [Spring AI 2.0.0 GA](https://spring.io/blog/2026/06/12/spring-ai-2-0-0-GA-available-now/)
- [Java 17 · JLS 14.11](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.11)
- [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)
- [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)

## Reflection

“Please don’t charge me again.” If that reaches payments but arrives at refunds as just “payment issue,” the ticket has made the trip for nothing. The one person who didn’t get a vote has supplied the sentence I most want to keep.

## A question to consider

The human queue is full. The customer reports a charge, the order still says unpaid and the bank receipt is unavailable. What status can you give the customer now? What should happen to the “Pay again” button, and why?
