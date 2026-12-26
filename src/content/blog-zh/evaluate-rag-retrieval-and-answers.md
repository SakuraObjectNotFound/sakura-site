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

[下载本地练习包](/downloads/spring-labs-35d625af.zip)，解压后进入有 `pom.xml` 的目录。用 JDK 17、Maven 3.9 执行 `mvn "-Dtest=EvaluationTest,AdvisorTest" test`。首次运行要下载依赖，三个测试都能在本地完成，无需数据库或模型密钥。先看 `EvaluationTest` 里的 X、A、A、B。把第二个 A 改成 B，再猜一猜哪条断言会失败。

## 准备一组小型标注问题

评估数据应和对应的语料版本一起保存。每条记录包含问题、相关 chunk 的稳定 ID、正确回答应覆盖的事实，以及 `answerable` 标记。问题可以覆盖直接查询、依赖两个 chunk 的问题、改写表达，以及语料中没有答案的问题。

相关 ID 为检索层提供确定的目标。必需事实为人工复核提供简短清单。`answerable` 标记用于统计系统对语料范围外问题的处理情况。

沿用 RAG 入门练习里的刻字杯，这次把问题和所需证据一起标出来。顾客问“我买的是刻字杯，签收才一天，能无理由退吗？”给练习库放三段文字。

| ID | 原文 |
| --- | --- |
| A | 普通商品签收后七天内可无理由退货，定制品按附页执行。 |
| B | 刻字杯属于定制品，不适用七天无理由退货。 |
| X | 仓库下午两点前收到的订单当天发出。 |

把这道题标成可回答，要求同时说明普通期限和刻字杯的例外，相关集合就是 A、B。再问“退货运费由谁承担”，三段都没说，标成不可回答。下文的 Java 集成测试另用独立的配送语料，避免把练习库混进去。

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

练习包的 `AdvisorTest` 用 `org.springframework.ai:spring-ai-rag:1.0.0` 运行下面的测试。`pgVectorStore` 是 `VectorStore` 类型的变量，本地接的是内存里的 `SimpleVectorStore`。库里只有一句话，“Orders received before 2 p.m. leave the same day.” 查询和文档都用同一个固定向量。第一次调用模拟模型时，测试检查提示里有没有问题和原文。第二次还要找到上一步的答案，模拟模型才返回 `YES`。

这里能查出评估时漏传了原文，却看不出哪种向量模型更会找资料。要比较检索质量，换上实际的向量库和嵌入模型，再用前面带标注的问题集算分。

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

测试传给评估器的上下文，正是回答模型检索到的上下文。手动拼提示词时，保留实际入选的 `List<Document>`。拿到回答后，把问题、这份列表和回答依次交给 `EvaluationRequest`。相关性评估通过，也可能漏掉材料 B，检索覆盖率还要靠前面的 ID 单独算。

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

检索器还真把附页找回来了，排第四。照顺序往模型那儿送，只收前三段，普通退货条款倒占了两个座。柜台这头我捧着刻字杯，柜台那头连说两遍“定制品按附页执行”。附页呢？在柜台底下。

## 思考

检索顺序是 X、A、A、B。甲先取前三段，再去掉重复项。乙先去重，再取前三段。两边都保留第一次出现的顺序。原始检索的 Recall@3 应该记多少？甲乙两边，谁真正把附页送到了模型手里？
