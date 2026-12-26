---
title: "Did retrieval actually find more of the right documents?"
description: "Split by document and pair results by question to expose regressions hidden by duplicated chunks and averages."
pubDate: "2026-12-22"
updatedDate: "2026-12-27"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "RAG Evaluation"]
draft: false
summaryZh: "从按文档拆样本到逐题配对，找出重复片段和平均数掩盖的退步。"
---

Ask the same seven questions before and after the change. The old system got A through D right. The new one got C through G right. Circle the questions they have in common.

| Outcome | Questions | Records to check |
| --- | --- | --- |
| Both correct | C, D | Which pages did each version cite? |
| Newly wrong | A, B | Where did the old source page rank this time? |
| Newly correct | E, F, G | How many new pages did these answers use? |
| Both wrong | None | — |

We gained one correct answer. Did we find more material? Suppose E, F and G all draw on the same page. Write that page under each question and look it up in the old records for C and D. If C already used it, three new correct answers add no new page to the list. Match the manual title, revision and page number when comparing the lists.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-rag-split-by-doc`, run `java RagSplitByDoc.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-rag-split-by-doc"></span>

## One manual, several translations, one split

A returns manual has Chinese and English editions plus an older revision. Each generates ten questions. A filename gives every file a stable fold while allowing translations of training questions to appear in evaluation.

```java
import java.util.*;

public class RagSplitByDoc {
  static int fold(String family, int count) {
    return Math.floorMod(family.hashCode(), count);
  }

  public static void main(String[] args) {
    var actual1 = fold("A", 5);
    if (!Objects.equals(actual1, 0)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = fold("B", 5);
    if (!Objects.equals(actual2, 1)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    var files = List.of("guide-a","guide-b","guide-c");
    var byFile = new TreeSet<Integer>();
    var byFamily = new TreeSet<Integer>();
    for (String file : files) {
        byFile.add(fold(file, 5));
        byFamily.add(fold("returns", 5));
    }
    System.out.println(byFile.size());
    System.out.println(byFamily.size());
  }
}
```

```text
0
1
3
1
```

The first two numbers, 0 and 1, are group IDs for A and B. The last two numbers, 3 and 1, count groups occupied by the manuals. The three filenames happen to land in three groups. Give them all the key `returns` and the translation and old edition stay with the original. The program only sees the key you supply. Record that relationship in the inventory first. Adding a question ID to the key would split the family again.

For transfer from Chinese to English, design a separate cross-language test. Report transfer on familiar material apart from generalization to previously unseen manuals.

Complete example · `java-rag-split-by-doc/RagSplitByDoc.java`

<span id="case-java-rag-answerable"></span>

## Both systems answered three times

Take five questions. The first three are answerable from the corpus and the last two lack evidence. Each version answers three and abstains twice. Break the tie in answer rate by sorting outcomes into four buckets.

```java
boolean[] gold = {true,true,true,false,false};
boolean[][] runs = {{true,true,true,false,false}, {true,false,false,true,true}};
for (boolean[] run : runs) {
    var counts = new TreeMap<String,Integer>();
    for (int j = 0; j < gold.length; j++) {
        counts.merge(bucket(gold[j], run[j]), 1, Integer::sum);
    }
    System.out.println(counts);
}
```

**Lines 3–4 of the full output**

```text
{abstained=2, check-content=3}
{check-content=1, missed=2, unsupported=2}
```

The first version sends three supported questions to content review. Their answers still need verification. The second misses two supported questions and makes two unsupported claims. One answer rate hides failures in opposite directions.

Write acceptance cases for abstentions too. Ask for the region when a policy depends on it. If the source itself lacks a page, tell the reader which revision is available.

Complete example · `java-rag-answerable/RagAnswerable.java`

<span id="case-java-rag-first-rank"></span>

## The first hit stays put while reading time grows

A visitor needs the opening date in A and the required ID in B. Both ranking versions put A first. Alongside the first hit, measure how far the reader must scan to collect all required evidence.

```java
var required = Set.of("A", "B");
for (var ids : List.of(List.of("A","B","x","y"), List.of("A","x","y","B"),
                       List.of("A","x","y","z"))) {
    int depth = 0;
    for (int j = 1; j <= ids.size(); j++) {
        if (ids.subList(0, j).containsAll(required)) { depth = j; break; }
    }
    System.out.println(reciprocal(ids, "A") + " " + depth);
}
```

**Lines 3–5 of the full output**

```text
1.0 2
1.0 4
1.0 0
```

All three reciprocal ranks equal one. Completion depth rises from two to four and then zero marks an incomplete page. Including that sentinel in an average depth would reward missing evidence with an apparently shorter read.

Report completion rate together with depth among completed cases. Repeat with a three-result display limit. The second version moves from a longer read to an incomplete answer.

Complete example · `java-rag-first-rank/RagFirstRank.java`

<span id="case-java-rag-unique-hit"></span>

## Three hits and a missing piece of evidence

An expense question requires a limit in A and eligible departments in B. The first three hits point to A and the fourth finally brings B. Measure any hit and complete coverage in the same pass.

```java
var ranked = List.of("A","A","A","B");
var gold = Set.of("A","B");
for (int k : new int[]{1, 3, 4}) {
    var found = new HashSet<>(ranked.subList(0, k));
    found.retainAll(gold);
    System.out.println(hit(ranked, gold, k) + " " + found.size() + " " + found.equals(gold));
}
```

**Lines 3–5 of the full output**

```text
true 1 false
true 1 false
true 2 true
```

The first column stays true. The middle one counts distinct required items and remains at one through rank three. Only rank four covers both conditions. A three-item interface should keep that cutoff in offline evaluation.

Suppose the expense claim now needs four pages, A, B, C and D. Search returns A, F and D. How many of the three results can you use? Two of three gives you precision. Now Finance wants the paperwork. How much of the required set have you found? That denominator is four, so recall is 2/4, or 50%. Each page appears once in this exercise. If a second copy of A turns up, you still owe Finance B and C.

Specify the relationship between sources during labeling. Interchangeable guides need one hit, while complementary conditions each need support. Route empty labels to review before scoring.

Complete example · `java-rag-unique-hit/RagUniqueHit.java`

<span id="case-java-rag-macro-average"></span>

## One changed answer moves the macro average by 25 points

Language A hits eighty of a hundred queries. Language B has just two. Change one hit in B into two, then simulate a missing sample file. Do these three reports belong on a single trend line?

```java
var large = new ArrayList<>(Collections.nCopies(80, true));
large.addAll(Collections.nCopies(20, false));
for (var small : List.of(List.of(true,false), List.of(true,true), List.<Boolean>of())) {
    int correct = 80 + Collections.frequency(small, true);
    double pooled = (double) correct / (100 + small.size());
    System.out.printf(Locale.ROOT, "%d %.3f %.3f%n",
        small.size(), macro(List.of(large, small)), pooled);
}
```

**Lines 3–5 of the full output**

```text
2 0.650 0.794
2 0.900 0.804
0 0.800 0.800
```

Column one counts questions in language B. Column two is a macro average, giving each language half the weight. The first row gives (80% + 50%) ÷ 2 = 65%. One more correct answer in B gives (80% + 100%) ÷ 2 = 90%. Column three gives each question one vote. Going from 81/102 to 82/102 moves it by about one percentage point.

Both averages end at 80% in the last row. Check column one. None of B’s questions loaded.

Show per-language sample counts and the included languages beside the trend. Add independent questions for B and rerun the old ones separately to distinguish changes in difficulty from changes in the system.

Complete example · `java-rag-macro-average/RagMacroAverage.java`

<span id="case-java-rag-paired-delta"></span>

## A net gain hides a whole category lost

The old version finds two refund answers and one delivery answer. The new version adds three delivery hits and loses both refund hits. On a fixed six-question set, can the net gain tell you which team needs a review?

```java
var oldSet = Set.of("refund/1","refund/2","ship/1");
var newSet = Set.of("ship/1","ship/2","ship/3","ship/4");
var lost = losses(oldSet, newSet);
var gained = losses(newSet, oldSet);
System.out.println(gained.size() - lost.size());
System.out.println(lost);
System.out.println(gained);
```

**Lines 3–5 of the full output**

```text
1
[refund/1, refund/2]
[ship/2, ship/3, ship/4]
```

Swapping the set arguments recovers both regressions and gains. Three additions minus two losses produce a net gain of one. Refund coverage falls from two out of two to zero. The retained IDs make both failures directly replayable.

Verify identical query coverage and separate skipped runs from timeouts. For each regression find the first divergence in retrieval, reranking or evidence trimming so the right stage gets investigated.

Complete example · `java-rag-paired-delta/RagPairedDelta.java`

<span id="case-java-rag-token-overlap"></span>

## Swapping sender and recipient leaves the same tokens

Compare “A sends to B” with “B sends to A” and a paraphrase using “ships to”. Run token overlap as a candidate filter, then compare the ordered sender and recipient.

```java
var base = List.of("A","sends","B");
for (var row : List.of(List.of("B","sends","A"), List.of("A","ships","B"))) {
    double similarity = overlap(new HashSet<>(base), new HashSet<>(row));
    boolean roles = base.get(0).equals(row.get(0)) && base.get(2).equals(row.get(2));
    System.out.println(similarity + " " + roles);
}
```

**Lines 3–4 of the full output**

```text
1.0 false
0.5 true
```

The reversal receives a perfect score despite swapping roles. The paraphrase preserves direction but shares two of four distinct words and scores half. Merging directly at a threshold of 0.8 would make the wrong call on both examples.

Use high overlap to queue checks of roles, negation and quantities. Fixed positions work for these triples alone. Preserve both original questions when direction is ambiguous in natural sentences.

Complete example · `java-rag-token-overlap/RagTokenOverlap.java`

## Sources

- [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)
- [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## Reflection

Four correct answers became five, and A and B quietly slipped off the scorecard. I’d like to check the sources for the three gains. If they’re one page asked about three ways and the lost questions covered two critical steps, it sounds like a poor trade.

## A question to consider

The manual was valid at last week’s review. Today it’s been withdrawn with no replacement. Which edition of the source collection should you use to audit last week’s score, and which to decide on today’s release? Should quoting the old manual earn the same credit both times?
