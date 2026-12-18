---
title: "p95 快了九倍，怎么反而少了两份回答？"
description: "拿二十次请求和两个超时重算 p95，再把两台机器的结果合并，看看消失的等待去了哪儿。"
pubDate: "2026-08-27"
updatedDate: "2026-12-18"
tags: ["技术长文", "Java", "AI", "RAG Evaluation"]
firstPublished: 2026-12-12
---

四个请求里，前三个很快，最后一个等了很久。报表上的 p95 应该落在哪一个请求上？先排出四次原始耗时，再按最近秩的约定取值，同事就能从记录重算你的图。

## Java 17 · `java RagTailLatency.java`

```java
import java.util.*;

public class RagTailLatency {
  static int percentile(List<Integer> ms, int p) {
    if (ms.isEmpty() || p < 1 || p > 100) throw new IllegalArgumentException();
    var sorted = ms.stream().sorted().toList();
    return sorted.get((int) Math.ceil((double) p * sorted.size() / 100.0) - 1);
  }

  public static void main(String[] args) {
    var actual1 = percentile(List.of(40, 5, 15, 10), 50);
    if (!Objects.equals(actual1, 10)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = percentile(List.of(40, 5, 15, 10), 95);
    if (!Objects.equals(actual2, 40)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**输出**

```text
10
40
```

先把四个样本排成 5、10、15、40。最近秩法取向上取整后的位置，p50 取第二项而 p95 取第四项。

## 改一行配置，p95 就变漂亮了

给同一段服务准备二十个请求。前十八个各花 100 毫秒，第十九个花 900 毫秒，最后一个花 1200 毫秒。这是一组专门设计的对照数据。把超时门槛设在 1500 毫秒，二十个全成功。最近秩 p95 取第十九个，得到 900 毫秒。

现在把门槛收紧到 500 毫秒。假设其他请求丝毫不受影响，最后两个请求都在门槛处结束。只取成功样本，十八个里面排名第十八的耗时为 100 毫秒。报表顿时快了九倍。用户得到的完整回答却从二十份降到了十八份。

| 口径 | 1500 毫秒门槛 | 500 毫秒门槛 |
|---|---:|---:|
| 发起数 | 20 | 20 |
| 成功数 | 20 | 18 |
| 成功样本 p95 | 900 ms | 100 ms |
| 从发起到终止的 p95，含超时 | 900 ms | 500 ms |
| 一秒内成功的占比 | 95% | 90% |

最后一行是我愿意拿给产品同事看的口径。它需要一个双方都同意的时间目标，并且把没有交付结果的请求也放在分母里。倒数第二行回答另一个问题，读者花了多久才看到最终状态。超时那两条如果继续跑到成功要多久，单凭失败日志并不知道。把它们当成恰好 500 毫秒完成，会给不存在的回答安上成绩。

## 一次回答为什么有好几只秒表

流式问答的页面很容易先画出一个气泡。假设点击发生在第零毫秒，页面在 20 毫秒显示「正在查资料」，检索在 220 毫秒返回，第一段可读正文在 620 毫秒出现，最后一段在 2400 毫秒到达。气泡出现、首段可读和完整交付，各自能够解释一种体验。

如果 SDK 在第一次失败后自动重试，服务商看见两次调用，读者只问了一次。我的做法是给一次用户意图分配一个关联编号，下面挂每次尝试。体验报表从第一次点击算到最后一次终止，供应商的报表按尝试计数。把两张表硬拼成一列，重试恰好会增加那些慢请求的权重。

同一进程内测耗时优先用单调计时来源。不同机器的本地计时值没有共同起点，直接相减会得到一个很有想象力的数字。跨服务分析可以借助调用链关联事件，用客户端的一只钟记录总时间。检索和其他准备工作可能并行，各段的 p95 通常也不属于同一次请求。把它们全加起来，往往画出一位现实中不存在的读者。

## 为什么两台机器的 p95 不能取平均

甲处理一百个请求，每个都是 100 毫秒。乙只处理一个，花了 2000 毫秒。两台的 p95 分别是 100 和 2000，算术平均是 1050。把一百零一个请求放在一起，最近秩第九十六个仍然是 100。

连按请求量加权平均也无法还原一般情形下的分布。小规模实验可以合并原始样本。生产监控若用兼容的直方图，先按同一时间窗汇总各桶计数，再估分位数。桶有宽度，得到的是估计值。若一秒正好是业务目标，就值得在一秒放一个桶边界，让达标计数更直接。

原来的四个样本也提醒我留心算法名称。这里采用最近秩，某些表格软件会在两个观测之间插值。对账前先交换一列原始值和所用算法，往往比翻一晚上监控配置快。

[Prometheus 直方图与摘要](https://prometheus.io/docs/practices/histograms/) · [样本分位数的不同定义](https://www.rdocumentation.org/packages/stats/versions/3.6.2/topics/quantile) · [线程池里等掉的预算](/zh/blog/java-bounded-queue/) · [远程桌面的端到端延迟](/zh/blog/bandwidth-and-latency/)

## 参考资料

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

只把一个慢请求改成超时，再计算成功请求的 p95。数值可能改善，用户体验却变差，这正是同时报告失败数的原因。

## 思考

超时阈值一改，如何保持两份延迟报告可比？
