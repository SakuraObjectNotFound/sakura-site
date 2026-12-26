---
title: "RAG Evaluation in Spring AI: Retrieval and Answer Quality"
description: "Use Recall@k to check evidence coverage and Spring AI to evaluate claims against the retrieved passages."
summaryZh: "先用 Recall@k 检查所需证据是否找齐，再用 Spring AI 核对回答中的每条主张。"
pubDate: 2026-12-10
updatedDate: "2026-12-26"
ai: {"kind": "guide", "topic": "evaluation"}
tags: ["Spring AI", "RAG", "Evaluation", "Testing", "Java"]
featured: false
draft: false
---
A reader asks about the refund deadline and receives a fluent answer drawn from the shipping policy. To trace that mistake, save what retrieval returned and what the model wrote from it. Those two records tell the reviewer where to start.

This guide separates the two checks. It uses fixed document labels for retrieval metrics and Spring AI 1.0's `RelevancyEvaluator` for answer-to-context relevance. The companion demo uses Spring Boot 3.5 and Spring AI 1.0.0; the evaluator API is shown in Spring AI's [1.0 reference](https://docs.spring.io/spring-ai/reference/1.0/api/testing.html).

[Download the local exercises](/downloads/spring-labs-35d625af.zip). Unzip them, enter the directory with `pom.xml` and run `mvn "-Dtest=EvaluationTest,AdvisorTest" test` with JDK 17 and Maven 3.9. The first run downloads dependencies. All three tests run locally without a database or model credentials. Find X, A, A, B in `EvaluationTest`. Which assertion would fail if you changed the second A to B?

## Keep a small, labeled question set

Store evaluation cases next to the corpus version they describe. Each case needs a question, the stable IDs of relevant chunks, the facts a correct answer should include, and an `answerable` flag. Include direct lookups, questions that need two chunks, paraphrases, and questions whose answer is absent.

The relevant IDs give retrieval a deterministic target. Required facts give a reviewer a short checklist for answer correctness. The `answerable` flag measures whether the system declines questions outside the corpus.

Take the engraved mug from the introductory RAG exercise and label the evidence for a refund request. “My engraved mug arrived yesterday. Can I return it because I’ve changed my mind?” Put three passages in a practice collection.

| ID | Text |
| --- | --- |
| A | Standard goods can be returned for a change of mind within seven days of delivery. See the appendix for custom goods. |
| B | Engraved mugs are custom goods and are excluded from seven-day change-of-mind returns. |
| X | Orders received before 2 p.m. leave the same day. |

Mark the question answerable. Require both the usual window and the exception for engraved mugs, so the relevant set is A and B. Now ask who pays for return postage. None of these passages says, so label that question unanswerable. The Java integration test later uses a separate shipping collection. Keep the practice data out of it.

## Measure retrieval before generation

For one query, Recall@k divides the number of distinct relevant IDs in the first *k* results by the number of relevant IDs. If the first hit is at rank `r`, the reciprocal rank for that query is `1/r`. A miss scores zero. Mean reciprocal rank (MRR) averages those scores across queries.

Suppose the answer requires A and B and retrieval returns X, A, A, B. Recall@3 is `1/2` and Recall@4 is `2/2`. Reciprocal rank stays at `1/2`. The `reciprocalRank` method below scans the full list it receives. Pass only the first *k* entries when computing MRR@k.

Unanswerable cases with no relevant IDs have a zero recall denominator. Score them separately here by checking whether the system abstains or requests more information. Keep answerable misses in the average with a score of zero.

```java
static double recallAtK(List<String> retrievedIds, Set<String> relevantIds, int k) {
  if (k < 1 || relevantIds.isEmpty()) {
    throw new IllegalArgumentException("k and relevant IDs must be present");
  }
  long hits = retrievedIds.stream()
      .limit(k)
      .distinct()
      .filter(relevantIds::contains)
      .count();
  return hits / (double) relevantIds.size();
}

static double reciprocalRank(List<String> retrievedIds, Set<String> relevantIds) {
  for (int i = 0; i < retrievedIds.size(); i++) {
    if (relevantIds.contains(retrievedIds.get(i))) {
      return 1.0 / (i + 1);
    }
  }
  return 0.0;
}
```

Give chunks stable source IDs when ingesting the corpus. Labeling UUIDs regenerated on every import makes comparisons harder to read. If a question depends on two chunks, include both IDs in its relevant set; Recall@k then shows whether the retriever found the full evidence set.

## Check the answer against the retrieved context

Spring AI's `RelevancyEvaluator` asks an evaluator model whether the response fits the question and the context supplied to the answer model. The following test uses `RetrievalAugmentationAdvisor`, which places its retrieved context in the `ChatResponse` metadata.

In the exercises, `AdvisorTest` runs this method with `org.springframework.ai:spring-ai-rag:1.0.0`. The variable `pgVectorStore` has type `VectorStore` and points to an in-memory `SimpleVectorStore` containing one sentence, “Orders received before 2 p.m. leave the same day.” The document and question get the same fixed vector. The model stub checks that the first prompt includes the question and the policy. Before returning `YES` on the second call, it also checks for the answer from the first call.

This catches missing context on the evaluation call. To compare retrieval quality, plug in your vector store and embedding model and score the labeled queries above.

```java
@Test
void answerIsRelevantToRetrievedContext() {
  String question = "Which shipping orders leave on the same day?";

  RetrievalAugmentationAdvisor ragAdvisor = RetrievalAugmentationAdvisor.builder()
      .documentRetriever(VectorStoreDocumentRetriever.builder()
          .vectorStore(pgVectorStore)
          .build())
      .build();

  ChatResponse response = ChatClient.builder(chatModel).build()
      .prompt(question)
      .advisors(ragAdvisor)
      .call()
      .chatResponse();

  EvaluationRequest request = new EvaluationRequest(
      question,
      response.getMetadata().get(RetrievalAugmentationAdvisor.DOCUMENT_CONTEXT),
      response.getResult().getOutput().getText());

  EvaluationResponse result = new RelevancyEvaluator(ChatClient.builder(chatModel))
      .evaluate(request);

  assertThat(result.isPass()).isTrue();
}
```

The test keeps the evaluator context identical to the context retrieved for the answer. If you assemble the prompt yourself, keep the `List<Document>` you actually included. Once the answer arrives, pass the question, that list and the answer to `EvaluationRequest`, in that order. An answer may pass the relevance check even if the retriever missed B. Use the labeled IDs to measure coverage separately.

## Turn scores into a useful review

Record these values for each run:

| Layer | Signal | What a change points to |
|---|---|---|
| Retrieval | Recall@k, MRR, result count | Chunking, metadata filters, embedding model, or index settings |
| Answer | RelevancyEvaluator result, required-fact checklist | Prompt context, answer instructions, or model behavior |
| Runtime | p50/p95 duration, input/output tokens, evaluator calls | User latency and evaluation spend |

Spring AI exposes observations for its chat and vector-store components, and its response metadata can include token usage. Keep query text and source content in the evaluation dataset. For operational logs, retain case IDs, scores, model identifiers, and durations for trend review.

Run retrieval metrics as deterministic CI checks. Run evaluator-model checks in an opt-in integration job with a pinned model and a fixed dataset. The evaluator uses an additional model call, so count its tokens and latency in the evaluation budget. Review disagreements against the source passages before changing a threshold.

The first useful result is a failure map: cases with missing source IDs point to retrieval; cases with all expected IDs and a weak answer point to generation or context assembly. This map gives each change a measurable target.

## References

- [Spring AI 1.0 Evaluation Testing](https://docs.spring.io/spring-ai/reference/1.0/api/testing.html)
- [Spring AI 1.0 Observability](https://docs.spring.io/spring-ai/reference/1.0/observability/index.html)
- [RAG with Spring AI and pgvector](/blog/spring-ai-rag-existing-spring-boot/)
- [pgvector HNSW tuning](/blog/tuning-pgvector-hnsw-recall-latency-storage-cost/)
- [Runnable project examples](/projects/)

## Reflections

The retriever found the appendix all right. Fourth in line. Only the first three passages go to the model, and the standard policy takes up two places. There I am at the counter with my engraved mug, hearing “See the appendix for custom goods” twice. The appendix is still under the counter.

## A question to consider

Retrieval returns X, A, A, B. One team takes the first three passages and then removes duplicates. The other removes duplicates first and takes the first three that remain. Both keep the order of first appearance. What Recall@3 goes in the log for the original retrieval? Who actually sends the appendix to the model?
