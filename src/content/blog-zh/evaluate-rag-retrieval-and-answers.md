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
问刻字杯能不能退，助手引了句“下午两点前下单，当天发出”。追到仓库那页，就能断定搜索出了错吗？要是退货条款也找回来了，只在写答复时漏掉，重做索引就白忙了。

本文把检查拆成两层：用固定文档标签计算检索指标，再用 Spring AI 1.0 的 `RelevancyEvaluator` 检查回答与上下文的相关性。配套示例使用 Spring Boot 3.5 和 Spring AI 1.0.0；评估器 API 见 Spring AI 的 [1.0 参考文档](https://docs.spring.io/spring-ai/reference/1.0/api/testing.html)。

[下载本地练习包](/downloads/spring-labs-35d625af.zip)，解压后进入有 `pom.xml` 的目录。用 JDK 17、Maven 3.9 执行 `mvn "-Dtest=EvaluationTest,AdvisorTest" test`。首次运行要下载依赖，三个测试都能在本地完成，无需数据库或模型密钥。先看 `EvaluationTest` 里的 X、A、A、B。把第二个 A 改成 B，再猜一猜哪条断言会失败。

## 准备一组小型标注问题

先用纸和笔做一份答案表。把手册切成可以单独取回的小段，每一段叫一个 chunk，给它一个不会随导入次数改变的编号（ID）。把这份手册的版本也写在表头。

每道题留四格。原问题是什么？哪些段落能作证？完整回答要说到哪几件事？只凭这版手册，能不能答？最后一格在代码里叫 `answerable`。

沿用 RAG 入门练习里的刻字杯，这次把问题和所需证据一起标出来。顾客问“我买的是刻字杯，签收才一天，能无理由退吗？”给练习库放三段文字。

| ID | 原文 |
| --- | --- |
| A | 普通商品签收后七天内可无理由退货，定制品按附页执行。 |
| B | 刻字杯属于定制品，不适用七天无理由退货。 |
| X | 仓库下午两点前收到的订单当天发出。 |

把这道题标成可回答，要求同时说明普通期限和刻字杯的例外，相关集合就是 A、B。再问“退货运费由谁承担”，三段都没说，标成不可回答。下文的 Java 集成测试另用独立的配送语料，避免把练习库混进去。

## 先测检索，再测生成

单个问题的 Recall@k 等于前 *k* 条里命中的不同相关 ID 数除以全部相关 ID 数。首个相关结果排在第 `r` 位，这道题的倒数排名记 `1/r`，没有命中记 0。对评测集中的单题倒数排名取平均，才是 MRR。

这一题要 A、B 两段，搜到的顺序却是 X、A、A、B。前三个位置里，A 占了两席，却只补齐一份证据，所以 Recall@3 是 `1/2`。放到第四个位置，B 也进来了，Recall@4 才是 `2/2`。第一份有用的材料始终排第二，两个截断点的倒数排名都是 `1/2`。

现在回到练习包，把第二个 A 改成 B。前三条已经凑齐 A 和 B，`EvaluationTest` 里要求前三条召回率等于 0.5 的断言就会失败。还原样本再继续。下面的 `reciprocalRank` 会看完传入的列表，算 MRR@k 时记得先把每份列表截到前 *k* 条。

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

读第一段 Java 时留意方法调用的顺序。`limit(k)` 先划定要看的位置，`distinct()` 才去掉里面的重复编号，`filter` 留下能作证的那些。每次导入都重新生成 UUID 的话，上次标成 A 的段落这次已经换了名字，答案表也就对不上了。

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

假设同一批题昨天和今天的结果不同，下面这几列能帮接手的人选出第一条要重放的记录。

| 层 | 指标 | 变化指向 |
|---|---|---|
| 检索 | Recall@k、MRR、结果数量 | 分块、metadata 过滤、embedding 模型或索引设置 |
| 回答 | RelevancyEvaluator 结果、必需事实清单 | 提示词上下文、回答指令或模型行为 |
| 运行 | p50/p95 耗时、输入/输出 token、评估器调用数 | 用户延迟和评估开销 |

Spring AI 为聊天和向量存储组件提供观测能力，响应元数据也能包含 token 用量。建议在评估日志里保留 case ID、得分、模型标识和耗时。查询文本与来源内容由评估数据集单独管理。

把检索指标作为确定性的 CI 检查。评估模型检查放在可选集成任务中，固定模型和数据集。评估器会额外调用一次模型，因此把它的 token 和耗时计入评估预算。调整阈值前，先对照来源段落复核模型判断不一致的案例。

拿刻字杯那道题收尾。结果名单里连 B 都没有，先查搜索。名单有 B，送给模型的文字只到 A，查拼接时截在了哪里。要是 B 明明白白写在输入里，助手却还拿发货时间回答退货问题，就把这对输入和答复一起留给下一次复测。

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
