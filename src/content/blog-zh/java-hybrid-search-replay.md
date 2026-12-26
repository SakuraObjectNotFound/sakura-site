---
title: "混合检索复盘，为什么两份榜单都没排第一的文档赢了"
description: "手算倒数排名融合，再沿过滤、去重、重排与上下文预算追一遍证据。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI News", "langchain4j", "AI Engineering", "AI"]
draft: false
---

找一份旧版维修手册。拿型号去搜，关键词榜把 A 放在第一。换成按文字意思找相近资料的向量榜，前五名里却没有 A。手册 B 在两张榜上都排第五。一本有个第一，一本有两个第五，谁排在前面？

这回只借两张榜的名次来打分。每上榜一次加 `1/(k + 名次)`，没上榜就不加。两边用同一个常数 k。A 得 `1/(k + 1)`，B 得 `2/(k + 5)`。要打平，B 的分母正好得是 A 的两倍，即 `k + 5 = 2 × (k + 1)`，算出 k = 3。

k 取 2，A 的 1/3 胜过 B 的 2/7。取 4，B 的 2/9 胜过 A 的 1/5。两本手册一个名次都没挪，变的只是头名能占多少便宜。其他手册有没有机会赢，还得看整张榜。

## 先改召回深度，再改融合参数

对照 [Milvus 中文文档中的 RRF 排序器](https://milvus.io/docs/zh/rrf-ranker.md)，在两张纸上分别写下检索顺序。下表中只有 B 同时出现。名次从 1 起算，这组数据专门用来隔离候选截断的影响。

| 名次 | 关键词 | 向量 |
| --- | --- | --- |
| 1 | A | F |
| 2 | C | G |
| 3 | D | H |
| 4 | E | I |
| 5 | B | B |

设 k=4，两张榜都取前五时，B 得到 2/9，超过各自的第一名。若只把向量候选数降到四，B 的总分变成 1/9。A 和 F 同得 1/5。这里还要指定同分时的次序，例如按文档编号升序。调大 k 无法补回没进榜的那份证据。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-ai-workshop-rffusion`，运行 `java Demo.java`，把结果和 `expected.txt` 比对。包里提供五个标有源码路径的本地算例。前面的双榜表格可手算，涉及 Milvus 的两节需要另备索引和查询环境。

<span id="case-release-lab-hybrid-filter-both-branches"></span>

## 混合检索的过滤条件要跑过两条查询路径

LangChain4j 1.17.0 修复了 Elasticsearch 混合搜索全文分支的过滤条件。只检查融合后的第一条结果，可能漏掉另一条分支里的错配。 [langchain4j/langchain4j 1.17.0 · 2026-06-26](https://github.com/langchain4j/langchain4j/releases/tag/1.17.0)

### 让两条检索路径分别遇到被过滤的文档

在本地索引放两条虚构的产品手册，都含相同的罕见型号，分别标记 A、B。查询该型号并要求只返回 A，先单独查看全文命中，再查看向量候选，最后查看融合列表。把召回上限设得能容纳两条。整张结果中若出现 B，记录它第一次出现在哪份列表。

<span id="case-release-lab-milvus-hybrid-ablation"></span>

## 用三种问法检查 Milvus 的混合检索

LangChain4j 1.19.0 更新了 Milvus 集成并支持混合搜索。只收集一种问法，很难看出文本匹配和向量召回分别贡献了什么。 [langchain4j/langchain4j 1.19.0 · 2026-08-14](https://github.com/langchain4j/langchain4j/releases/tag/1.19.0)

### 把型号和故障描述拆开查

给一份维修说明写三种查询：精确型号、完全不用型号的故障描述，以及把两者写在一起的请求。固定索引与候选数量，分开运行可用的单路检索和混合检索。对每组写下目标文档排名或缺席，并记录误排第一的文档。再换一份说明重复，避免结论依赖某个幸运型号。

<span id="case-java-ai-workshop-rffusion"></span>

## 一张榜单的冠军和两张榜单的亚军

关键词榜把 A 排在第一，B 排在第二。向量榜也把 B 排第二，却根本没召回 A。试着把融合常数从 60 改到 0，看看 A 会不会夺回冠军，再给关键词榜加一份副本。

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

前三行单算 k = 60 时第一、第五和第四十名各得多少。接下来才看这次的 A 和 B，注意 B 已换成两榜第二。每行左边是 A，右边是 B。

第 4、5 行用 60，第一和第二只差一点，关键词榜算两遍也还是 B 赢。末两行把常数降为零。原先 A 得 1，B 两个 1/2，打平。复制关键词榜后，A 再拿 1，B 只能再拿 1/2。多抄一份榜单，就给这一路加了权。

排查异常时把每篇文档在每路的名次和贡献分别打印出来。约定缺席贡献为零，单路重复文档只取一次，并写下平分时的排序规则。

完整示例 · `java-ai-workshop-rffusion/Demo.java`

<span id="case-java-rag-duplicate-chunks"></span>

## 切片编号不同，正文却有一半相同

一页手册按位置切成三段，检索结果还混入第一段的副本。只按标识去重后，第二段仍有一半与第一段重叠。用小整数代替词元位置，量一量每个名额究竟买到多少新内容。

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

**完整程序输出的第 3 至 5 行**

```text
a 4 4
b 2 6
c 4 10
```

第二列是新增位置数，第三列是累计覆盖。三段长度之和为十二，实际只覆盖十个位置。若只剩两个名额，a 和 c 覆盖八个位置，比 a 和 b 多两个。但关键条件可能恰好写在位置 4 和 5。

位置比较必须限定在同一份文档的同一修订中。相邻块若共同组成一句话，我会先拼接连续区间，保留原始出处，再把空出来的预算给其他证据。

完整示例 · `java-rag-duplicate-chunks/RagDuplicateChunks.java`

<span id="case-java-ai-workshop-rerank-pairs"></span>

## 重复命中的同一篇文档能少算几次

检索器为“怎么退票”和“退款几天到账”分别召回资料。票务说明 A 在第一个问题下被两路检索同时找到，第二个问题也找到了 A。重排之前去重，送给模型的任务还剩几份？

```java
record Pair(String query, String doc) {}
var pairs = new java.util.LinkedHashSet<Pair>();
String[][] hits = {{"A","A","B"}, {"A","C"}};
for (int q = 0; q < hits.length; q++) {
    for (String doc : hits[q]) pairs.add(new Pair("q" + q, doc));
}
for (Pair p : pairs) System.out.println(p.query() + "/" + p.doc());
```

**完整程序输出的第 4 至 7 行**

```text
q0/A
q0/B
q1/A
q1/C
```

五条命中里有四个独立的问答评分任务。只拿文档编号去重会剩三条，第二个问题就失去了 A 的分数。交叉编码器同时读取问题与文档，取消操作的相关性与到账时长的相关性可以相差很远。

这里的问题编号只在一次请求内有效。跨请求复用时，还得区分问题内容、实际送入的段落版本和重排模型版本。保留原来的召回来源，便于解释同一个命中来自哪几路。

完整示例 · `java-ai-workshop-rerank-pairs/Demo.java`

<span id="case-java-rag-freshness"></span>

## 撤回当天还能搜到旧规则吗

站内公告在三月一日发布，三月十日起撤回，替代公告要到三月十二日才出现。有人在十一日问了问题。今天重跑检索时，哪一版可以当作当时可见的证据？

```java
String issued = "2025-03-01", removed = "2025-03-10";
for (String day : List.of("2025-03-09","2025-03-10","2025-03-11","2025-03-12")) {
    boolean old = eligible(issued, day) && !eligible(removed, day);
    boolean fresh = eligible("2025-03-12", day);
    System.out.println(day + " " + old + " " + fresh);
}
```

**完整程序输出的第 3 至 6 行**

```text
2025-03-09 true false
2025-03-10 false false
2025-03-11 false false
2025-03-12 false true
```

旧版在发布日开始可见，撤回日当天就退出，形成左闭右开的区间。十日和十一日都没有可引用的公告。若只挑发布时间最晚且不晚于提问日的记录，十一日仍会把已撤回的旧版交给用户。

若发布日期和检索索引实际可见时间不同，分别记录两者。按小时回放时还要固定时区。只有实际对用户开放的资料才能计入当次可答范围。

完整示例 · `java-rag-freshness/RagFreshness.java`

<span id="case-java-rag-context-pack"></span>

## 规则装进去了，例外却被挤在门外

第一段写常规退货期，第二段列例外商品，第三段是独立的寄送说明。前两段合起来才构成完整证据。窗口只有十个单位时，哪种装法会让读者误以为所有商品都能退？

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

**完整程序输出的第 3 至 4 行**

```text
[0, 2] [2]
[0, 1] [0, 1]
```

预算十时，逐段选择会留下规则和寄送说明，偏偏缺了例外。成组后只剩寄送说明，系统应承认无法判断能否退货。预算再多一个单位，整组规则就能入场。多出来的一点空间恰好跨过了证据完整性的门槛。

先给问题标出必需的证据组，再给可选背景分预算。若整组超长，尝试找一段同时陈述规则与例外的原文，并把引用指回那个位置。

完整示例 · `java-rag-context-pack/RagContextPack.java`

## 参考资料

- [Java 17 · JLS 15.17.2](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.2)
- [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)
- [Java 17 · JLS 15.17.1](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.1)
- [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

两份第五名凑出一个冠军，倒也有趣。只是维修师傅要修的那台机器，要是连型号都对不上，我这半天就给隔壁车间选了本好书。型号和生效日期先核过，才轮得到榜单投票。

## 思考

只比 A 和 B，k 仍取 4。A 在关键词榜第一，向量榜缺席。B 在关键词榜第五，向量榜升到第四。关键词榜取前五，向量榜只取前四。这回 B 能赢吗？向量榜再少取一条呢？
