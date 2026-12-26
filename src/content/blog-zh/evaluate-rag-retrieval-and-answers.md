---
title: "Spring AI RAG 评估：分别检查检索与回答"
description: "先用 Recall@k 检查所需证据是否找齐，再用 Spring AI 核对回答中的每条主张。"
pubDate: 2026-12-10
updatedDate: "2026-12-26"
ai: {"kind": "guide", "topic": "evaluation"}
tags: ["Spring AI", "RAG", "评估", "测试", "Java"]
featured: false
draft: false
---

用户问的是退款期限，回答写得很顺，却引用了配送条款。要追这次错误，得同时留下两份材料：检索器当时找回了什么，模型据此写出了什么。否则即使知道答案错了，也很难决定先改哪一处。

本文把检查拆成两层：用固定文档标签计算检索指标，再用 Spring AI 1.0 的 `RelevancyEvaluator` 检查回答与上下文的相关性。配套示例使用 Spring Boot 3.5 和 Spring AI 1.0.0；评估器 API 见 Spring AI 的 [1.0 参考文档](https://docs.spring.io/spring-ai/reference/1.0/api/testing.html)。

## 准备一组小型标注问题

评估数据应和对应的语料版本一起保存。每条记录包含问题、相关 chunk 的稳定 ID、正确回答应覆盖的事实，以及 `answerable` 标记。问题可以覆盖直接查询、依赖两个 chunk 的问题、改写表达，以及语料中没有答案的问题。

相关 ID 为检索层提供确定的目标。必需事实为人工复核提供简短清单。`answerable` 标记用于统计系统对语料范围外问题的处理情况。

## 先测检索，再测生成

单个问题的 Recall@k 等于前 *k* 条里命中的不同相关 ID 数除以全部相关 ID 数。首个相关结果排在第 `r` 位，这道题的倒数排名记 `1/r`，没有命中记 0。对评测集中的单题倒数排名取平均，才是 MRR。

假设需要 A 和 B 两份材料，检索依次返回 X、A、A、B。Recall@3 为 `1/2`，Recall@4 为 `2/2`，两个截断点的倒数排名都是 `1/2`。下方的 `reciprocalRank` 会遍历传入的整份列表。计算 MRR@k 时，调用前先截取前 *k* 条。

对没有任何相关 ID 的无答案题，Recall 的分母为零。本例把这些题单独统计，记录系统是否拒答或要求补充材料。可回答却没命中的题仍以零分计入平均值。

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

入库时为 chunk 分配稳定的来源 ID。每次导入都重新生成 UUID，会让前后结果难以对照。如果一道题需要两个 chunk 才能回答，就把两个 ID 都放进相关集合；Recall@k 会显示检索是否找齐证据。

## 对照检索上下文检查回答

Spring AI 的 `RelevancyEvaluator` 会调用评估模型，检查回答是否符合问题和回答模型收到的上下文。下面的测试使用 `RetrievalAugmentationAdvisor`，检索上下文会保存在 `ChatResponse` 元数据中。

示例假设使用 Spring `@SpringBootTest`、`spring-boot-starter-test`、已配置的 `ChatModel`，以及只放入这条政策文本的独立 `pgVectorStore`：“Orders received before 2 p.m. leave the same day.” 代码省略 import。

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

测试传给评估器的上下文，正是回答模型检索到的上下文。手动组装 RAG 提示词时，可以在组装提示词的同一位置把检索到的 `Content` 列表传入 `EvaluationRequest`。Spring AI 的评估器给出相关性信号；上面的 ID 指标单独衡量检索覆盖率。

## 让得分支持代码审查

每次运行记录以下数据：

| 层 | 指标 | 变化指向 |
|---|---|---|
| 检索 | Recall@k、MRR、结果数量 | 分块、metadata 过滤、embedding 模型或索引设置 |
| 回答 | RelevancyEvaluator 结果、必需事实清单 | 提示词上下文、回答指令或模型行为 |
| 运行 | p50/p95 耗时、输入/输出 token、评估器调用数 | 用户延迟和评估开销 |

Spring AI 为聊天和向量存储组件提供观测能力，响应元数据也能包含 token 用量。建议在评估日志里保留 case ID、得分、模型标识和耗时。查询文本与来源内容由评估数据集单独管理。

把检索指标作为确定性的 CI 检查。评估模型检查放在可选集成任务中，固定模型和数据集。评估器会额外调用一次模型，因此把它的 token 和耗时计入评估预算。调整阈值前，先对照来源段落复核模型判断不一致的案例。

首轮结果应能呈现故障分布：缺少预期来源 ID 的案例指向检索；预期 ID 齐全、回答得分偏低的案例指向生成或上下文组装。这份分布为下一次改动提供可测目标。

## 参考资料

- [Spring AI 1.0 评估测试](https://docs.spring.io/spring-ai/reference/1.0/api/testing.html)
- [Spring AI 1.0 观测能力](https://docs.spring.io/spring-ai/reference/1.0/observability/index.html)
- [Spring AI 与 pgvector RAG 示例](/zh/blog/spring-ai-rag-existing-spring-boot/)
- [pgvector HNSW 调优](/zh/blog/tuning-pgvector-hnsw-recall-latency-storage-cost/)
- [可运行的示例项目](/zh/projects/)

## 读后有感

假设退款期从七天改到十四天，两版手册一起排进前五条，检索这边看着挺热闹。顾客最后听见的却只有一个期限。我会把条款生效日和回答实际引用的那一句并排写，等下次改规则，拿同一笔订单再问一遍。

## 思考

顾客在新规生效前一天下单，生效后一天申请退款。条款里哪句话决定用新规还是旧规？退款期从哪天算，又得看哪一句？
