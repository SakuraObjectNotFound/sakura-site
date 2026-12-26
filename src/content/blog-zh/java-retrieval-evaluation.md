---
title: "检索改版真的找对了更多资料吗"
description: "从按文档拆样本到逐题配对，找出重复片段和平均数掩盖的退步。"
pubDate: "2026-12-22"
updatedDate: "2026-12-27"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "RAG Evaluation"]
draft: false
---

同一批七个问题，改版前后各问一次。把答对的题号摊在桌上，旧版是甲乙丙丁，新版是丙丁戊己庚。先把两边都有的题号圈出来。

| 两次成绩 | 题号 | 要翻哪份记录 |
| --- | --- | --- |
| 都对 | 丙、丁 | 两版各引用了哪一页 |
| 由对变错 | 甲、乙 | 旧版找到的那一页，新版排到哪儿去了 |
| 由错变对 | 戊、己、庚 | 三道题用了几页新资料 |
| 都错 | 无 | — |

答对的题多了一道。找到的资料呢？假如戊己庚用的是同一页，把页码写在三个题号下面，再去丙丁的旧记录里找。要是丙早就用过这一页，新增三道正确答案也没给资料清单添上一页。比较两版清单时，书名、版本和页码得一起对。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-rag-split-by-doc`，运行 `java RagSplitByDoc.java`，把结果和 `expected.txt` 比对。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-rag-split-by-doc"></span>

## 一份手册的翻译件，抽签时算几份

同一份退货手册有中文、英文和改版前的旧稿。每篇又派生了十道题。把文件名传给分组函数，看起来每个文件都很稳定，可是测试集里可能有训练集原题的翻译。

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

开头的 0 和 1 是试算 A、B 得到的组号。后面的 3 和 1 才是手册被分到了几组。用三个文件名分，恰好分到三组。改用同一个手册编号 `returns`，译稿和旧稿就都跟着原文走了。程序只认识你交给它的编号，得先在清单里标好这些文件的关系。把题号拼进编号，又会把同一本手册的题拆开。

若目标恰好是评测从中文迁移到英文的效果，可以另设跨语言测试。把同源迁移和全新手册的泛化能力分开报告，别让一种成绩替另一种作答。

完整示例 · `java-rag-split-by-doc/RagSplitByDoc.java`

<span id="case-java-rag-answerable"></span>

## 两套系统都回答了三次，谁在硬猜

准备五个问题，前三题在资料里有答案，后两题没有。两个版本都回答三次、拒答两次。单看回答率完全打平，换成四个格子再看哪个版本值得进入内容复核。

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

**完整程序输出的第 3 至 4 行**

```text
{abstained=2, check-content=3}
{check-content=1, missed=2, unsupported=2}
```

第一个版本把三道有依据的题都送到了内容检查，答案是否正确还要另验。第二个版本漏掉两道有依据的题，同时对两道缺资料的题给出断言。相同的回答率掩盖了两种方向相反的失败。

给拒答也写验收样例。比如缺少适用地区时，明确指出缺哪条信息并请用户补充地区。若文档本身缺页，就告诉用户当前能查到哪一版。

完整示例 · `java-rag-answerable/RagAnswerable.java`

<span id="case-java-rag-first-rank"></span>

## 第一条一直命中，读者要翻几条才够

读者问展览在哪天开放、需要什么证件。日期在 A，证件在 B。两个检索版本都把 A 摆在最前面。给首个命中再配一个指标，数清看完全部必需资料要翻到第几条。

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

**完整程序输出的第 3 至 5 行**

```text
1.0 2
1.0 4
1.0 0
```

三次首条的倒数名次都为一。第二列从二增加到四，第三次用零表示整页都没凑齐。若把这个零直接并入平均阅读深度，漏掉关键资料反而会拉低均值，让失败看起来更省力。

并列报告凑齐资料的题目比例和成功题目的阅读深度。给界面设定只展示前三条的限制再测一次，第二个版本就会从“读得慢”变成“看不全”。

完整示例 · `java-rag-first-rank/RagFirstRank.java`

<span id="case-java-rag-unique-hit"></span>

## 命中三次，为什么还缺一份证据

报销问题需要同时查到费用上限 A 和适用部门 B。榜单的前三条都指向 A，第四条才出现 B。把“至少找到一条”和“所需资料齐全”放在同一次循环里计算。

```java
var ranked = List.of("A","A","A","B");
var gold = Set.of("A","B");
for (int k : new int[]{1, 3, 4}) {
    var found = new HashSet<>(ranked.subList(0, k));
    found.retainAll(gold);
    System.out.println(hit(ranked, gold, k) + " " + found.size() + " " + found.equals(gold));
}
```

**完整程序输出的第 3 至 5 行**

```text
true 1 false
true 1 false
true 2 true
```

第一列从头到尾都为真。中间一列只统计不同的必要证据，第三个位置仍然只有一份。直到第四条才有足够资料回答两个条件。若界面最多展示三条，离线评测就该保留这个截断点。

把报销清单摊大一点。现在得找齐 A、B、C、D 四页，搜索框下只列出 A、F、D。问“搜出来的三页有几页能用”，分母是 3，精确率为 2/3。财务催你交齐材料，问“要交的四页找齐了多少”，分母就得换成 4，召回率为 2/4，正好一半。练习里每页只出现一次。要是又搜出一份 A，手里缺的照旧是 B 和 C。

标注时写清证据之间的关系。两篇可互换的操作指南只要找到一篇即可，互相补充的条件则要分组逐项命中。空标注单独列为待审题。

完整示例 · `java-rag-unique-hit/RagUniqueHit.java`

<span id="case-java-rag-macro-average"></span>

## 只改一道题，宏平均跳了二十五个百分点

甲语言有一百题，八十题命中。乙语言只有两题。让乙从一题命中变成两题全中，再模拟乙的样本文件没加载。三份报告中的平均数值得放在一条趋势线上吗？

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

**完整程序输出的第 3 至 5 行**

```text
2 0.650 0.794
2 0.900 0.804
0 0.800 0.800
```

第一列数乙有几题。第二列是宏平均，每种语言各占一半。第一行算的是 (80% + 50%) ÷ 2 = 65%。乙多答对一题，就变成 (80% + 100%) ÷ 2 = 90%。第三列让每道题各占一份，81/102 变成 82/102，只动了约一个百分点。

最后一行两个平均数都报 80%。回头看第一列，乙的题一张都没读进来。

趋势图旁列出各语言题数和参与计算的语言清单。优先给乙补充独立问题，同时保留旧题复测，区分新增题的难度与系统本身的变化。

完整示例 · `java-rag-macro-average/RagMacroAverage.java`

<span id="case-java-rag-paired-delta"></span>

## 多答对一道题，失守的却是整类问题

旧版能找到两条退款说明和一条配送说明。新版补齐三条配送问法，却丢掉原来两条退款问题。固定同一套六题，试着从净增益倒推应该交给哪位维护者检查。

```java
var oldSet = Set.of("refund/1","refund/2","ship/1");
var newSet = Set.of("ship/1","ship/2","ship/3","ship/4");
var lost = losses(oldSet, newSet);
var gained = losses(newSet, oldSet);
System.out.println(gained.size() - lost.size());
System.out.println(lost);
System.out.println(gained);
```

**完整程序输出的第 3 至 5 行**

```text
1
[refund/1, refund/2]
[ship/2, ship/3, ship/4]
```

同一个差集函数交换两次参数，就能取回退步与进步两张清单。净增一题等于新增三题减去丢掉两题，退款组却从两题全中掉到零。只要把编号保留下来，就能直接重跑那两次失败。

确认两版确实跑过相同题目，再把漏跑和超时单列。逐题对比第一处差异发生在召回、重排还是证据裁剪，才能把问题送到对应环节。

完整示例 · `java-rag-paired-delta/RagPairedDelta.java`

<span id="case-java-rag-token-overlap"></span>

## 把寄件人和收件人交换，词集完全没变

工单里有两句短话，“甲寄给乙”和“乙寄给甲”。另有一句把“寄给”换成“发给”。让词集相似度做一次候选筛查，再加上有顺序的寄件人与收件人检查。

```java
var base = List.of("A","sends","B");
for (var row : List.of(List.of("B","sends","A"), List.of("A","ships","B"))) {
    double similarity = overlap(new HashSet<>(base), new HashSet<>(row));
    boolean roles = base.get(0).equals(row.get(0)) && base.get(2).equals(row.get(2));
    System.out.println(similarity + " " + roles);
}
```

**完整程序输出的第 3 至 4 行**

```text
1.0 false
0.5 true
```

第一句把人物角色整个调换，相似度反而满分。第二句保留方向，只换了一个动词，交集两个词、并集四个词，得分只有一半。若用 0.8 直接合并，就会把这两个例子都处理反。

把高重叠结果留给下一步核对角色、否定词和数量。这里固定位置只适合三词样例。真实句子若无法稳定识别方向，保留两条原始问题更便于追查。

完整示例 · `java-rag-token-overlap/RagTokenOverlap.java`

## 参考资料

- [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)
- [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## 读后有感

答对的题从四道涨到五道，甲乙两题就这么从成绩单上溜走了。新添的三道还得翻翻出处。万一只是一页手册换了三种问法，拿两道关键步骤题去换，我看这买卖有点亏。

## 思考

上周验收时手册仍有效，今天已经撤下，暂时没有替代版。要复查上周的成绩，又要决定今天能否上线，分别用哪一天的资料判卷？两次都答出手册原话，能得一样的分吗？
