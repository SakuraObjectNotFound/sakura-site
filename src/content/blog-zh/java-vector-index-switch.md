---
title: "换嵌入模型的一天，旧缓存和新索引怎么交班"
description: "给每次查询钉住同一版模型、缓存和分片，留一条能走通的回退路径。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Embeddings"]
draft: false
---
商品改过退货说明，连搜两遍，有时看到新条款，有时还是旧的。搜索用的嵌入模型刚从甲版换成乙版。这种模型把一段文字换成一串数，叫向量。甲乙都给出 768 个数，怎么知道两次查询走的是哪一版？

假设商品目录分开存，每部分只管一批商品，这样的一部分叫作分片。查询时可以取出缓存里的旧向量，省去把同一句话再算一次的工夫。拿着向量去各分片查，才会读到商品说明。

做一次切换演练。暂停乙版的一个分片，连查两次同一件商品。沿查询向量、命中的缓存项、实际查到的分片和最终排序，逐项记下模型构建版本和文本处理版本，查同一请求里有没有混用两套坐标。另抄一栏商品说明的修订号。向量都用上乙版了，这一栏仍可能停在昨天。

下面把宽度缩成三维来演示。先让两份记录的名字都叫 `catalog-v2`，观察只比名字和宽度的函数，再给同一组记录补上构建与预处理信息。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-embedding-model-id`，运行 `java EmbeddingModelId.java`，把结果和 `expected.txt` 比对。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-embedding-model-id"></span>

## 模型名沿用旧值，向量还在同一套坐标里吗

目录检索重新训练了一次，展示名仍叫 `catalog-v2`，维度也保持三维。旧文档还没重建，查询服务却已经切换。给名字和维度都合格的请求再核对两个字段。

```java
import java.util.*;

public class EmbeddingModelId {
  static boolean compatible(String model, int width) {
    return "catalog-v2".equals(model) && width == 3;
  }

  public static void main(String[] args) {
    var actual1 = compatible("catalog-v1", 3);
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = compatible("catalog-v2", 3);
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    record Space(String build, String prep) {}
    var stored = new Space("r17", "clean2");
    for (Space query : List.of(stored, new Space("r18","clean2"),
                               new Space("r17","clean3"))) {
        boolean basic = compatible("catalog-v2", 3);
        System.out.println(basic + " " + (basic && stored.equals(query)));
    }
  }
}
```

```text
false
true
true true
true false
true false
```

先印的 `false` 和 `true` 只试了模型名。接下来三行才拿查询和索引配对。索引记的是 `r17` 这版模型，配 `clean2` 这套文字清理规则。第一行原样配对。第二行只换成 `r18`，第三行只换成 `clean3`。光看名称和维度，左列三次都放行。右列要求两项版本都相同，后两次就停下了。若想放宽这个条件，得先拿实际查询检验新旧搭配。

将不可变版本写进索引清单。若查询和文档各有独立编码器，记录经过验证的配对编号。切换和回退都按配对执行，避免半套更新。

完整示例 · `java-embedding-model-id/EmbeddingModelId.java`

<span id="case-java-embedding-cache-revision"></span>

## 一次空格清理，该让哪些缓存退休

编辑只删掉了标题首尾的空格，发布系统把修订号从 7 升到 8。向量服务在送入模型之前一直会做 `strip()`。比较原稿、实际输入和缓存判定，找出这次重算的缘由。

```java
String oldText = "  Spring guide  ", newText = "Spring guide";
System.out.println(oldText.equals(newText));
System.out.println(oldText.strip().equals(newText.strip()));
System.out.println(reusable(8, "v1", 7, "v1"));
System.out.println(reusable(7, "v1/trim2", 7, "v1/trim1"));
```

**完整程序输出的第 3 至 6 行**

```text
false
true
false
false
```

原始文本变化了，真正送入模型的字串却相同。按发布修订号失效会多算一次，换来的是简单可查的行为。最后一行模拟清理规则升级，即使文章没动，组合标识的改变也能让旧缓存退出。

若重算成本高，可在同一权限范围内用实际输入摘要和处理流水线版本定位向量，仍单独记录文章修订号。对缩进有意义的代码块，先验证清理规则不会改变内容。

完整示例 · `java-embedding-cache-revision/EmbeddingCacheRevision.java`

<span id="case-java-embedding-drift"></span>

## 把坐标对调，长度检查还会通过吗

一次导入改动把两列写反。抽查的每条向量长度都合格，搜索“向东”的固定测试却开始返回北边的地标。用两个坐标轴上的点复原这次变化。

```java
double[][] landmarks = {{1,0}, {0,1}};
for (double[] v : landmarks) {
    double x = v[0], y = v[1];
    System.out.println(nearUnit(y, x, 0.001) + " " + x + " " + y);
}
System.out.println(nearUnit(0.8, 0.8, 0.001));
```

**完整程序输出的第 3 至 5 行**

```text
true 1.0 0.0
true 0.0 1.0
false
```

交换坐标不会改变平方和。对固定查询 (1, 0)，交换前的点积取原横坐标，交换后取原纵坐标，前两行的最后两列显示名次刚好颠倒。末行故意让长度改变，证明检查本身仍在工作。

给每次导入留几条方向已知的查询和预期首条文档。查询侧与文档侧分开回放，若两侧同步交换坐标，点积仍相同，单做端到端对照可能看不出变化。

完整示例 · `java-embedding-drift/EmbeddingDrift.java`

<span id="case-java-embedding-tie-order"></span>

## 同分页面翻到第二页，上一条又回来了

三篇文档都是九分，搜索每页只显示两条。第一页读完以后新增一篇编号更靠前的同分文章。排序规则一字未改，第二页却可能又见到老朋友。

```java
var first = rank(Map.of("b",9, "c",9, "d",9));
var later = rank(Map.of("a",9, "b",9, "c",9, "d",9));
System.out.println(first.subList(0, 2));
System.out.println(later.subList(2, 4));
String cursor = first.get(1);
System.out.println(later.stream().filter(k -> k.compareTo(cursor) > 0).toList());
```

**完整程序输出的第 3 至 5 行**

```text
[b, c]
[c, d]
[d]
```

插入 a 把 c 从第二位推到第三位。跳过两条会重复读到 c。以 c 为界只往后取能读到 d，也意味着本轮不会展示新插入的 a。读者想看冻结结果还是最新动态，决定了这件事能否接受。

这里只因全员同分才能单独比较编号。跨分值时游标要同时记录分数和唯一编号，按分数降序、编号升序继续。若已有分数也会变，考虑绑定查询快照。

完整示例 · `java-embedding-tie-order/EmbeddingTieOrder.java`

<span id="case-java-embedding-shard-merge"></span>

## 两个分片各取冠军，能拼出全局前二吗

甲分片的前两名得 99、98 分，乙分片的冠军得 70 分。为了省传输，每个分片先只发冠军。再让甲多发一条，同时模拟乙也有甲的同名副本，看看结果如何变化。

```java
var top = Map.of("a",99);
var two = Map.of("a",99, "b",98);
var other = Map.of("c",70);
for (var pool : List.of(merge(top, other), merge(two, other),
                        merge(two, Map.of("a",95, "c",70)))) {
    var ids = pool.keySet().stream()
        .sorted(Comparator.<String>comparingInt(pool::get).reversed())
        .limit(2).toList();
    System.out.println(ids + " " + pool.get("a"));
}
```

**完整程序输出的第 3 至 5 行**

```text
[a, c] 99
[a, b] 99
[a, b] 99
```

第一轮合并器压根没见到 b，再聪明的排序也恢复不了 98 分。第二轮全局前二都来自甲。第三轮 a 的副本只保留较高的 99 分，免去同一篇文档占两个位置的问题。实验假定两个分片分数可直接比较。

精确排序且分片内主键唯一时，取全局前 k 通常要允许每片提供前 k，并统一打平规则。合并后还有权限或版本过滤时，预留补取下一页的能力。

完整示例 · `java-embedding-shard-merge/EmbeddingShardMerge.java`

<span id="case-java-embedding-index-cutover"></span>

## 主键一个没少，为什么旧文章又出现了

待切换的索引应该有 A 的第二版和 B 的第一版。新索引里 A 仍是第一版，还多出一篇已经撤下的 C。先用原来的单向差集验收，再从反方向和版本维度各查一遍。

```java
var plan = Map.of("A",2, "B",1);
var ready = Map.of("A",1, "B",1, "C",3);
System.out.println(absent(plan.keySet(), ready.keySet()));
System.out.println(absent(ready.keySet(), plan.keySet()));
for (String id : new TreeSet<>(plan.keySet())) {
    if (ready.containsKey(id) && !plan.get(id).equals(ready.get(id))) {
        System.out.println(id + " " + ready.get(id) + " -> " + plan.get(id));
    }
}
```

**完整程序输出的第 3 至 5 行**

```text
[]
[C]
A 1 -> 2
```

第一行空集合只证明计划中的主键在场。交换实参后，多余的 C 现了形。两侧共有的 A 需要再比一次修订号。三种差异分别对应补写、清理和更新，混成一个总数就很难安排重试。

验收时给两份清单固定同一截止点，再单独回放截止点后的增量。若版本号可能被复用，就比较实际参与向量化的文本摘要，并保留差异明细。

完整示例 · `java-embedding-index-cutover/EmbeddingIndexCutover.java`

## 参考资料

- [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)
- [Java 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- [Java 17 · Comparator](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Comparator.html)
- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)
- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)

## 读后有感

切换那天，最好挑一句刚改过的退货说明当路标。新入口、回退入口各走一遍，商品都找着了。点进去才吓一跳，一边还能退，另一边期限已经过了。要是验收只勾“搜到了”，顾客可得挑个入口来办退货。

## 思考

假设这里只缓存查询向量，商品说明每次都从分片取。同一商品第一次查到新条款，第二次命中向量缓存，却读到旧条款。单凭“命中”能怪缓存吗？把两次请求并排，分别查哪几项版本和路由记录？
