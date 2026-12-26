---
title: "推理服务还装得下几条请求？从填充浪费算到 KV 缓存"
description: "用同一批长短请求，分别算出有效词元、注意力范围、缓存页和显存下限。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI Engineering"]
draft: false
---

把四封邮件排成四行，每个词元占一格。前三封各 17 格，最后一封 65 格。要把它们一起装进一个长方形，就得把前三行各补 48 格空白。这叫填充。开了 4 × 65 = 260 格，正文只用了 116 格。让长邮件单独跑，三封短的一起跑，合起来只开 65 + 3 × 17 = 116 格。

生成回复时，模型还要回看前面的词元。把算过的键（Key）和值（Value）存起来供后面复用，叫 KV 缓存。假设缓存一页 16 格，每封邮件独占自己的页。17 格就要两页，65 格得用五页。四封信各自所需的页数加起来，两种排法都是 2 + 2 + 2 + 5 = 11 页。若两批先后跑，用完就能释放，同时占用的峰值还得另算。

把长邮件删短一个词元，64 格正好装满四页。少写一个词元，省下了一整页。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-ai-workshop-token-occupancy`，运行 `java Demo.java`，把结果和 `expected.txt` 比对。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-ai-workshop-token-occupancy"></span>

## 给回答预留座位以后，资料还能放几段

一个 4096 词元的窗口要装下系统指令和格式开销 320、用户原问 164、历史 1500，还要留出 512 给回答。检索返回三段按相关性排好的证据。最后一段一定要扔掉吗？

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1024","2048","4096"}) {
            System.out.println(100L * Integer.parseInt(s) / 4096);
        }

        int remaining = 4096 - 320 - 164 - 1500 - 512;
        for (int cost : new int[]{900, 750, 600}) {
            if (cost > remaining) {
                System.out.println("skip " + cost);
                continue;
            }
            remaining -= cost;
            System.out.println("left " + remaining);
        }
    }
}
```

```text
25
50
100
left 700
skip 750
left 100
```

前三行的 25、50、100 是 1024、2048、4096 各占窗口的百分之几。真正往里装资料，从 `remaining` 开始算。4096 扣完固定开销剩 1600，放进 900 剩 700，第二段要 750，差 50。跳过它还放得下第三段的 600。若唯一的出处恰好在第二段，倒可以从旧对话里腾出 50，保留前两段。

先标出必须保留的事实和原问，再考虑压缩历史。最后用目标模型的分词器重算拼接后的完整请求，把段落标题、引用编号和分隔符一起带上。

完整示例 · `java-ai-workshop-token-occupancy/Demo.java`

<span id="case-java-ai-workshop-pad-waste"></span>

## 同样拆成两批，填充量能差多少

四条请求分别长 2、3、39、40 个词元。服务一次只能放两条，同批都要补到较长那条的长度。把最长和最短的分开以后，还有必要关心另外两条坐哪桌吗？

```java
for (int[] order : new int[][]{{2,3,39,40}, {2,39,3,40}}) {
    int slots = 0;
    for (int j = 0; j < order.length; j += 2) {
        slots += 2 * Math.max(order[j], order[j + 1]);
    }
    System.out.println(slots + " " + (slots - 84));
}
```

**完整程序输出的第 4 至 5 行**

```text
86 2
158 74
```

有效长度之和一直是 84。第一种排法两批分别开 6 和 80 个位置，只浪费 2 个。第二种排法两个批次都被长请求撑大，浪费了 74 个。即便极值已经分开，两个批次的最大值之和仍可相差很远。

在线服务还要给分桶设最长等待时间。拿相同的到达记录回放两种排法，分别画出填充占比和最慢一成请求的排队时间，别让省下的空位全花在等人上。

完整示例 · `java-ai-workshop-pad-waste/Demo.java`

把训练时的分母问题留到文末的[微步练习](#case-java-ai-workshop-microbatch)。眼下先在纸上画两页，每页 16 格。第一封短邮件写满 32 格后，它的第 33 个词元该落在哪一页？

<span id="case-java-ai-workshop-attention-tri"></span>

## 把两封信放进同一个窗口

我把长度为 3 和 2 的两封短信拼成一行送进模型。两封信属于不同读者，第二封的第一个词元只能看自己。普通的五阶下三角有 15 个格子，哪几个应该被涂掉？

```java
int[] doc = {0, 0, 0, 1, 1};
int visible = 0;
for (int row = 0; row < doc.length; row++) {
    var line = new StringBuilder();
    for (int col = 0; col < doc.length; col++) {
        boolean ok = col <= row && doc[row] == doc[col];
        line.append(ok ? '#' : '.');
        if (ok) visible++;
    }
    System.out.println(line);
}
System.out.println(visible);
```

**完整程序输出的第 4 至 9 行**

```text
#....
##...
###..
...#.
...##
9
```

行是发问的位置，列是可读取的位置。前 3 行仍有 6 格，后两行只剩 1 格和 2 格。少掉的 6 格恰好是第二封的两个位置各自回望第一封的三个位置。只防止偷看未来，挡不住后一封读取前一封。

我的回归检查会点名第 4 行第 1 列必须关闭、第 5 行第 4 列必须打开。只核对总数 9 还不够，开错一格再关错一格，总数照样漂亮。这里检验的是可见关系，不能据此推算内核会跳过多少计算。

完整示例 · `java-ai-workshop-attention-tri/Demo.java`

<span id="case-java-ai-workshop-kv-size"></span>

## 同样的两条序列，排布方式多花了多少缓存

两条请求的历史长度分别是 512 和 128。假设 32 层配置相同，缓存既不共享也不压缩。我分别按真实长度分配和按最长长度给两条都留足空间。

```java
long perToken = 2L * 8 * 64 * 2 * 32;
long packed = (512 + 128) * perToken;
long rectangle = 2 * 512 * perToken;
for (long b : new long[]{packed, rectangle, rectangle - packed})
    System.out.println(b / (1L << 20) + " MiB");
```

**完整程序输出的第 4 至 6 行**

```text
40 MiB
64 MiB
24 MiB
```

把 `perToken` 从左读到右。键和值两份，每层有 8 个 KV 头（各存一组键和值），每个头的键和值各有 64 个数，每个数 2 字节，一共 32 层。乘下来，一个词元要 65,536 字节。这里数的是存进缓存的头，查询用的头数可能不同。

第二条请求从 128 格补到 512 格，多领 384 格。384 × 65,536 字节，除以 1,048,576 换成 MiB，正好是输出里的 24。

我会在固定批量下只改变第二条长度。若实测呈阶梯状增长，就去核对页大小和预分配策略。模型权重、工作区和分配器保留空间仍需另计。

完整示例 · `java-ai-workshop-kv-size/Demo.java`

<span id="case-java-ai-workshop-cache-pages"></span>

## 一页能放下的总量，分给四个人却要四页

四个请求分别有 1、1、1、13 个词元。调度器看到总数 16，刚好够一页。我按请求独占页面重新算一遍，再让每条请求分别增长 1、3、4 个词元，观察变化。

```java
for (int extra : new int[]{0, 1, 3, 4}) {
    long used = 0, pages = 0;
    for (int n : new int[]{1, 1, 1, 13}) {
        used += n + extra;
        pages += (n + extra + 15L) / 16;
    }
    System.out.println(used + " " + pages + " " + (pages * 16 - used));
}
```

**完整程序输出的第 4 至 7 行**

```text
16 4 48
20 4 44
28 4 36
32 5 48
```

第三列是已分配却还没用的槽位。最后一次总量只加了四个，最长那条却从 16 跨到 17，需要新开一页。其他三条空出的空间不能直接借给它。先求和再向上取整会漏掉每条序列的尾页。

上线估容量时我会保存长度分布和同时活跃的请求数。启用前缀共享后，同一物理页只能记一次，另外保留引用关系，方便解释为什么释放一条请求没有立刻回收整页。

完整示例 · `java-ai-workshop-cache-pages/Demo.java`

<span id="case-java-ai-workshop-microbatch"></span>

## 训练延伸练习 · 最后三个微步到底该除以几

每个微步合计 16 条样本，原计划攒四步。数据只够再跑三步。我拿一个标量模拟每步的平均贡献，故意让最后一步比前两步大，观察两种归一化的差异。

```java
double[] means = {1, 1, 4};
double sum = 0;
for (double g : means) sum += g;
System.out.println(16 * means.length);
System.out.println(sum / 4 + " " + sum / means.length);
System.out.println((16 + 16 + 4 * 4) / 36.0);
```

**完整程序输出的第 4 至 6 行**

```text
48
1.5 2.0
1.3333333333333333
```

三步齐整时有 48 条样本，继续除以 4 会把平均贡献压到应有的四分之三。末行再把第三步改成只剩 4 条，按三步等权也错了。此时前两步各贡献 16，最后一步贡献 16，总共除以 36。

我会把每次参数更新对应的实际样本数写进日志，并查清框架在哪一层做了平均。这个标量试验只解释分母，不能证明带随机层的两次训练会逐位一致。

完整示例 · `java-ai-workshop-microbatch/Demo.java`

## 参考资料

- [Java 17 · JLS 15.17.2](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.2)
- [Java 17 · JLS 15.18](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.18)
- [Java 17 · JLS 15.17.1](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.1)
- [PagedAttention · Kwon et al.](https://arxiv.org/abs/2309.06180)

## 读后有感

第 65 个词元也太阔气了，一个人占一整页。旁边三封短邮件挤在各自的第二页头一格，四位凑一桌绰绰有余。可惜规矩定得早，每封邮件只准坐自家的桌。

## 思考

给三封各 17 个词元的短邮件每封加 15 个词元，长邮件仍是 65 个。每页 16 格，各封独占。原有的 11 页够不够？要是把同样这 45 个新词元全塞到其中一封短邮件里呢？
