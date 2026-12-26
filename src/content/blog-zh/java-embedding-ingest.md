---
title: "第一批向量入库前，先让坏数据暴露出来"
description: "给嵌入流水线算内存、查形状、查非有限值，再用几个手算得出的向量核对相似度。"
pubDate: "2026-12-22"
updatedDate: "2026-12-27"
firstPublished: "2026-12-22"
tags: ["Java", "AI Engineering", "AI", "Embeddings"]
draft: false
---

先在纸上画三支箭头，都从原点出发，分别向右、向上、向左，各走一格。把终点坐标 (1,0)、(0,1)、(−1,0) 写在三条短句旁边。这里给每句话配的一对数就是一个二维向量，方向是我们特意选的，方便核对。

拿第一支箭头当查询。余弦相似度看两支箭的夹角，同向得 1，直角得 0，反向得 −1。把第二条改成 (0,0)，连方向都没了。改回原值，再删掉第三条的最后一个数，这回还没算角度就该报错了，表里约定每行得有两个数。

把三条输入按原编号 1、2、3 送入。过滤掉第 2 条后，剩下的是 1 和 3。若直接把两条结果与原始列表的前两项配对，第 3 条的向量就会挂到第 2 条文档上。这个错误连维度检查也能通过。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。想先核对开头的余弦分数，可以从第五节的方向实验读起。要查原编号怎样防止错配，再看第三节的五行样本。按顺序做实验，解压后先进入 `java-ai-workshop-embedding-bytes`，运行 `java Demo.java`，把结果和 `expected.txt` 比对。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-ai-workshop-embedding-bytes"></span>

## 新索引能装下，切换当天为何还会满盘

我给一百万条 768 维向量做一次精度迁移。旧版每维四字节，新版两字节。为了能回退，两个版本至少要同时存在一段时间。采购表上最应该圈出的究竟是哪一行？

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"128","768","1536"}) {
            System.out.println(4L*Integer.parseInt(s));
        }

        long elements = 1_000_000L * 768;
        long oldBytes = elements * 4, newBytes = elements * 2;
        for (long bytes : new long[]{oldBytes, newBytes, oldBytes + newBytes})
            System.out.printf(java.util.Locale.ROOT, "%d %.3f GiB%n",
                bytes, bytes / 1073741824.0);
        System.out.println(1_000_000 * 768 * 4);
    }
}
```

```text
512
3072
6144
3072000000 2.861 GiB
1536000000 1.431 GiB
4608000000 4.292 GiB
-1222967296
```

前三行按每个数 4 字节，分别算一条 128、768、1536 维向量占多少字节。拿中间那个 3072 乘一百万，就是旧版的 3,072,000,000 字节。新版省下一半。切换时两版同在，向量本身就要 4.292 GiB（1 GiB = 1,073,741,824 字节）。

再看末行，容量怎么成了负数？把 `1_000_000L` 末尾的 `L` 去掉，乘法按 32 位整数来算，乘到 4 就越界了。这时再把结果存进长整数也来不及。

我的容量表会再给文档编号、索引结构、构建临时文件各留一行，拿一批真实分片测量。压缩向量后的召回变化另做对照，节约字节本身不能替结果质量背书。

完整示例 · `java-ai-workshop-embedding-bytes/Demo.java`

<span id="case-java-embedding-batches"></span>

## 批次成功了一半，续传从哪里开始

十条记录每四条提交一次。第二批写完编号 4 和 6 后连接断开，编号 5 还在等待。日志最后出现了 6，下一次从 7 开始会发生什么？

```java
var committed = Set.of(0,1,2,3,4,6);
System.out.println(batches(10, 4));
var retry = new ArrayList<Integer>();
for (int row = 0; row < 10; row++) {
    if (!committed.contains(row)) retry.add(row);
}
System.out.println(retry);
System.out.println(batches(retry.size(), 3));
```

**完整程序输出的第 3 至 5 行**

```text
[0..4, 4..8, 8..10]
[5, 7, 8, 9]
[0..3, 3..4]
```

原始区间右端不包含在内。续传清单第一项正是会被最大编号跳过的 5。末行是对新清单的位置重新分批，第一批的三个位置实际映射到原编号 5、7、8。把位置当编号又会写错三行。

固定源文件版本，把写入回执和稳定主键一起保存。若存储只能返回整批状态，先验证按主键重复写入的效果，再决定能否安全地重放整批。

完整示例 · `java-embedding-batches/EmbeddingBatches.java`

<span id="case-java-embedding-shape"></span>

## 一批五行，保留原编号再隔离坏行

导入文件里夹了空行、两维旧向量和一条长度正确却带有无效值的记录。目标维度为三。若先丢掉空行再给剩余向量重新编号，修复文件时容易找错位置。

```java
double[][] file = {{1,2,3}, {}, {4,5}, {6,7,Double.NaN}, {8,9,0}};
for (int j = 0; j < file.length; j++) {
    double[] row = file[j];
    String status = !shape(row, 3) ? "width=" + row.length
        : Arrays.stream(row).allMatch(Double::isFinite) ? "ok" : "value";
    System.out.println((j + 1) + " " + status);
}
```

**完整程序输出的第 3 至 7 行**

```text
1 ok
2 width=0
3 width=2
4 value
5 ok
```

第二、三行在形状检查就停下。第四行恰好三维，还要逐项检查才会暴露问题。第五行的最后一个坐标是合法的零，不能和第三行缺失的坐标混为一谈。给第三行补零会抹掉这条诊断线索。

可独立更新的文档可以先写入合格行并生成隔离清单。若读者必须看到同一完整快照，先写暂存索引，修好坏行并核对覆盖率之后再切换。

完整示例 · `java-embedding-shape/EmbeddingShape.java`

<span id="case-java-embedding-finite"></span>

## 第一个坏坐标会遮住第二个

四行向量里有三行出错，导入日志每行只留第一个异常位置。维护者想知道哪一列最常坏，准备按日志频数排查。把整行扫描的结果放在旁边再决定先查哪列。

```java
double inf = Double.POSITIVE_INFINITY, nan = Double.NaN;
double[][] rows = {{nan,1,inf}, {nan,2,nan}, {0,3,-inf}, {1,2,3}};
int[] first = new int[3], every = new int[3];
for (double[] row : rows) {
    int bad = badCoordinate(row);
    if (bad >= 0) first[bad]++;
    for (int j = 0; j < row.length; j++) {
        if (!Double.isFinite(row[j])) every[j]++;
    }
}
System.out.println(Arrays.toString(first));
System.out.println(Arrays.toString(every));
```

**完整程序输出的第 3 至 4 行**

```text
[2, 0, 1]
[2, 0, 3]
```

首错统计把下标零推到了榜首。完整扫描发现下标二在三条坏行里全部异常，只是前两次都被更靠前的异常抢走记录位置。两份统计分别回答“在哪里停止”和“哪里曾经坏过”。

线上拒绝坏行可以尽早返回，排查时抽出一批隔离样本做完整扫描。对异常集中列保存变换前后的值，沿着列映射、除法和归一化逐步缩小范围。

完整示例 · `java-embedding-finite/EmbeddingFinite.java`

<span id="case-java-embedding-cosine"></span>

## 垂直、反向和没有方向，分别排在哪

查询沿横轴向右。甲文档指向正上方，乙文档向左，丙文档在导入时两个坐标都成了零。如果缺失值默认填零分，丙会挤掉哪篇有方向的文档？

```java
for (double[] point : new double[][]{{0,3}, {-2,0}, {0,0}, {6,8}}) {
    var score = cosine(point[0], point[1]);
    String label = score.isPresent() ? Double.toString(score.getAsDouble()) : "missing";
    System.out.println(label + " " + score.orElse(0.0));
}
```

**完整程序输出的第 3 至 6 行**

```text
0.0 0.0
-1.0 -1.0
missing 0.0
0.6 0.6
```

查询朝正右方，拿横坐标除以箭头长度，就能算出这次的余弦。向上那支的横坐标是 0，得 0 分。向左得 −1。末行 (6,8) 长 10，得 6 ÷ 10 = 0.6。现在看两列唯一不一样的那一行。长度为零，本来算不了，右列硬填个 0，丙就和甲并列，还排到了乙前面。

排序前分开记录无方向样本，保留对应文档编号回查空文本和预处理。若查询自己就是零向量，直接返回无法计算，换一批候选也救不了分母。

让末行的 (6, 8) 当一回查询。练习里另一支箭头是 (4, 3)。横坐标相乘，纵坐标也相乘，两项相加就是点积，6 × 4 + 8 × 3 = 48。两支箭头的长度用勾股定理算，分别是 10 和 5。点积除以长度的乘积，48 ÷ 50 = 0.96。把 (4, 3) 的两个坐标对调，长度没变，点积却到了 50，余弦也到了 1。从原点走到 (6, 8)，走一半就到 (3, 4)。

完整示例 · `java-embedding-cosine/EmbeddingCosine.java`

<span id="case-java-embedding-centroid"></span>

## 平均出来的位置，离每个样本都远

把两类常见的客服问法投在一条数轴上，左边两条围着负九，右边两条围着正九。现在来了一个位置为零的新问题。仅凭它靠近平均值，就能放心把它归入这个队列吗？

```java
var points = List.of(-10.0, -8.0, 8.0, 10.0);
double all = centre(points);
double left = centre(points.subList(0, 2));
double right = centre(points.subList(2, 4));
for (double q : new double[]{0, 9}) {
    double nearest = Math.min(Math.abs(q - left), Math.abs(q - right));
    System.out.println(Math.abs(q - all) + " " + nearest);
}
```

**完整程序输出的第 3 至 4 行**

```text
0.0 9.0
9.0 0.0
```

第一列看全局质心，第二列看离两组质心中较近的距离。位置为零的查询恰好命中全局中心，却离最近的真实样本还有八个单位。位置九的情况反过来，它正好处在右侧两个样本之间。

这里的分组是事先给定的。实际做法可以把被单中心拒绝的真样本画出来，看看是否成团，再用留出的查询比较多中心带来的误收与漏收变化。

完整示例 · `java-embedding-centroid/EmbeddingCentroid.java`

## 参考资料

- [Java 17 · JLS 15.17.1](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.1)
- [Java 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)
- [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)

## 读后有感

挑出第 2 行，剩下 1 和 3。顺手重新编个号，1、2，倒是齐整了。等向量按新号码交回原表，第 3 行辛辛苦苦算出来的成绩，倒给缺考那位记上了。

## 思考

第 2 行补好了，偏巧同事刚把原表按标题排了一遍。现在按行号 2 去补，能保证补到那篇文档吗？拿三篇标题不同的文章排一排，给补写程序挑一个靠得住的认人办法。
