---
title: "How a document that won neither list wins hybrid search"
description: "Calculate reciprocal rank fusion by hand and trace evidence through filtering, deduplication, reranking and packing."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI News", "langchain4j", "AI Engineering", "AI"]
draft: false
summaryZh: "手算倒数排名融合，再沿过滤、去重、重排与上下文预算追一遍证据。"
---

Look up an old service manual by model number. Keyword search ranks A first. Vector search, which looks for similar meaning, leaves A out of its top five. Manual B ranks fifth on both lists. Which counts for more, one first place or two fifths?

Use ranks alone. Each appearance adds `1/(k + rank)` and an absence adds nothing. Both lists use the same constant k. A gets `1/(k + 1)` and B gets `2/(k + 5)`. For a tie, B’s denominator must be twice A’s. Solving `k + 5 = 2 × (k + 1)` gives k = 3.

At k = 2, A wins with 1/3 against 2/7. At k = 4, B wins with 2/9 against 1/5. Neither manual moved on either list. All we changed was the advantage of first place. Other manuals may still beat both.

## Change retrieval depth before tuning fusion

Use the [Milvus reference on RRF](https://milvus.io/docs/zh/rrf-ranker.md) and write out both lists. Only B occurs twice. Ranks start at one. This fixture isolates candidate truncation.

| Rank | Keyword | Vector |
| --- | --- | --- |
| 1 | A | F |
| 2 | C | G |
| 3 | D | H |
| 4 | E | I |
| 5 | B | B |

At k=4 and depth five on both sides, B earns 2/9 and beats both leaders. Reduce only vector depth to four and B falls to 1/9. A and F tie at 1/5. Specify a tie rule such as ascending document ID. A larger k cannot recover a missing appearance.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-ai-workshop-rffusion`, run `java Demo.java` and compare the result with `expected.txt`. The five sections with source paths run locally. You can work through the opening ranking table by hand. The two Milvus exercises require your own index and query environment.

<span id="case-release-lab-hybrid-filter-both-branches"></span>

## One filter, two branches of hybrid retrieval

LangChain4j 1.17.0 fixed filter handling in the full-text branch of Elasticsearch hybrid search. Inspecting only the first fused result can hide a mismatch in one branch. [langchain4j/langchain4j 1.17.0 · 2026-06-26](https://github.com/langchain4j/langchain4j/releases/tag/1.17.0)

### Test an excluded document on both retrieval paths

Index two fictional manuals containing the same unusual model number, labelled A and B. Query the number with a filter for A. Inspect lexical matches, vector candidates and then the fused list. Set the retrieval limit high enough for both entries. If B appears, record the first list in which it occurs.

<span id="case-release-lab-milvus-hybrid-ablation"></span>

## Three queries for a Milvus hybrid retrieval check

LangChain4j 1.19.0 updated its Milvus integration and added hybrid search. A single style of question makes it hard to tell what each retriever contributes. [langchain4j/langchain4j 1.19.0 · 2026-08-14](https://github.com/langchain4j/langchain4j/releases/tag/1.19.0)

### Search by model number and symptom separately

Write three queries for one repair manual: its exact model code, a symptom described without the code, and a request combining both. Hold the index and candidate limit constant. Run the available individual retrievers and the hybrid search separately. Record the target’s rank or absence, along with the strongest false hit. Repeat for a second manual to reduce dependence on one fortunate code.

<span id="case-java-ai-workshop-rffusion"></span>

## One win against two second places

A leads the lexical ranking with B second. Vector search also puts B second and misses A entirely. Move the fusion constant from 60 to zero, then see what happens if a copy of the lexical ranking slips into the input.

```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","5","40"}) {
            System.out.println(String.format(Locale.ROOT,"%.5f",1.0/(60+Integer.parseInt(s))));
        }

        for (int k : new int[]{60, 0}) {
            double a = 1.0 / (k + 1);
            double b = 1.0 / (k + 2);
            System.out.printf(Locale.ROOT, "%.5f %.5f%n", a, 2 * b);
            System.out.printf(Locale.ROOT, "%.5f %.5f%n", 2 * a, 3 * b);
        }
    }
}
```

```text
0.01639
0.01538
0.01000
0.01639 0.03226
0.03279 0.04839
1.00000 1.00000
2.00000 1.50000
```

The first three lines give the individual contributions of ranks 1, 5 and 40 at k = 60. The remaining lines compare A on the left with B on the right. B is now second on both lists.

Lines 4 and 5 use 60. First and second are so close that B wins even with the keyword list counted twice. In the last two lines k is zero. A gets 1 and B gets two halves, a tie. Copy the keyword list and A gains another 1 while B gains only half. That copy has given keyword search extra weight.

Log the rank and contribution per document and channel. Give missing hits zero contribution, count a document once within each list and define the tie breaker explicitly.

Complete example · `java-ai-workshop-rffusion/Demo.java`

<span id="case-java-rag-duplicate-chunks"></span>

## Distinct chunk IDs can share half their text

A manual page yields three spans and retrieval adds a copy of the first. Deduplication by ID still leaves half of the next span repeated. Use integer token positions to measure what each slot buys.

```java
var spans = Map.of("a", List.of(0,1,2,3), "b", List.of(2,3,4,5),
                   "c", List.of(6,7,8,9));
var seen = new HashSet<Integer>();
for (String id : select(List.of("a","a","b","c"), 3)) {
    int before = seen.size();
    seen.addAll(spans.get(id));
    System.out.println(id + " " + (seen.size() - before) + " " + seen.size());
}
```

**Lines 3–5 of the full output**

```text
a 4 4
b 2 6
c 4 10
```

The second column counts fresh positions and the third tracks total coverage. Twelve tokens cover ten positions. With two slots, a and c cover eight positions, two more than a and b. The decisive condition might still be at positions 4 and 5.

Compare offsets within a single document revision. When adjacent chunks complete a sentence, merge their intervals, keep the original citation and spend any saved budget on other evidence.

Complete example · `java-rag-duplicate-chunks/RagDuplicateChunks.java`

<span id="case-java-ai-workshop-rerank-pairs"></span>

## Counting repeated hits across questions

Two searches ask how to cancel a ticket and when the refund arrives. Both retrieval channels return policy A for the first question. The second question also returns A. How many scoring jobs can we safely keep after deduplication?

```java
record Pair(String query, String doc) {}
var pairs = new java.util.LinkedHashSet<Pair>();
String[][] hits = {{"A","A","B"}, {"A","C"}};
for (int q = 0; q < hits.length; q++) {
    for (String doc : hits[q]) pairs.add(new Pair("q" + q, doc));
}
for (Pair p : pairs) System.out.println(p.query() + "/" + p.doc());
```

**Lines 4–7 of the full output**

```text
q0/A
q0/B
q1/A
q1/C
```

Five hits contain four distinct scoring jobs. A document-only key leaves three and loses the second question's score for A. A cross-encoder reads both inputs together. The same text can be highly relevant to cancellation steps and barely relevant to refund timing.

Question numbers are local to this request. For reuse across requests include question content, the exact passage revision and the reranker version. Keep the source channels alongside each merged hit for later diagnosis.

Complete example · `java-ai-workshop-rerank-pairs/Demo.java`

<span id="case-java-rag-freshness"></span>

## The day a policy disappears

A notice appears on March 1 and is withdrawn effective March 10. Its replacement arrives on March 12. A reader asks on March 11. Which version can a replay use as evidence that was available then?

```java
String issued = "2025-03-01", removed = "2025-03-10";
for (String day : List.of("2025-03-09","2025-03-10","2025-03-11","2025-03-12")) {
    boolean old = eligible(issued, day) && !eligible(removed, day);
    boolean fresh = eligible("2025-03-12", day);
    System.out.println(day + " " + old + " " + fresh);
}
```

**Lines 3–6 of the full output**

```text
2025-03-09 true false
2025-03-10 false false
2025-03-11 false false
2025-03-12 false true
```

The original includes its release date and excludes its withdrawal date. Neither notice is visible on the tenth or eleventh. Choosing only the most recently published item before the question would resurrect the withdrawn notice on the eleventh.

Record publication and search visibility separately when indexing lags. Pin the time zone for hourly replay. Count only evidence that was accessible to the user at the time of the question.

Complete example · `java-rag-freshness/RagFreshness.java`

<span id="case-java-rag-context-pack"></span>

## Keeping an exception beside its rule

The first passage gives a return period, the second lists exceptions and the third explains shipping. The first two form a single piece of evidence. With a budget of ten, which packing rule might imply universal eligibility?

```java
var costs = List.of(6, 5, 4);
var groups = List.of(List.of(0,1), List.of(2));
var totals = groups.stream()
    .map(g -> g.stream().mapToInt(costs::get).sum()).toList();
for (int budget : new int[]{10, 11}) {
    var together = pack(totals, budget).stream()
        .flatMap(j -> groups.get(j).stream()).toList();
    System.out.println(pack(costs, budget) + " " + together);
}
```

**Lines 3–4 of the full output**

```text
[0, 2] [2]
[0, 1] [0, 1]
```

At ten units the individual scan keeps the rule and shipping while losing the exception. Grouping preserves shipping alone, leaving eligibility unresolved. One extra unit admits the whole pair. That small increase crosses a threshold for complete evidence.

Mark mandatory evidence groups before budgeting optional background. If a group is too large, look for a passage stating both rule and exception and link to that exact location.

Complete example · `java-rag-context-pack/RagContextPack.java`

## Sources

- [Java 17 · JLS 15.17.2](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.2)
- [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)
- [Java 17 · JLS 15.17.1](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.1)
- [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

Two fifth places can make a winner. If the machine in front of the mechanic is a different model, though, I’ve spent all that time picking out a lovely book for the shop next door. Check the model and effective date before the rankings get a vote.

## A question to consider

Compare only A and B at k = 4. A ranks first for keywords and is absent from the vector list. B ranks fifth for keywords and moves up to fourth for vectors. Keep five keyword hits and four vector hits. Does B win? What changes if you drop the last vector hit?
