---
title: "端侧推理快了 4.5 倍？用 Java 算一笔投机解码的时间账"
description: "从 Liquid AI 公布的手机数据出发，动手算两轮解码。一次接受更多候选，有时反而让用户多等了一会儿。"
pubDate: "2026-12-26"
firstPublished: "2026-12-26"
tags: ["Java", "AI Engineering", "Inference", "Benchmark"]
featured: false
draft: false
---

下面两份模拟日志里，A、B 各写了两轮。小模型先试着往下写，大模型从中挑出能用的部分。这么写，叫投机解码。计数用的是词元，也就是模型处理的一小段文字，一个词可能要分好几段。

A 平均每轮有 2.5 个词元被采纳，B 有 4 个。可换成“等一秒能读到多少”，A 交付 70 个，B 只有 62.5 个。时间花在哪儿了？

## 先读清手机上的 4.5 倍

12 月 21 日，Liquid AI 公布了为 LFM3 配套的 DFlash2 草稿模型。团队在三星 Galaxy S26 Ultra 上给出的 LFM3-1.7B 生成速率是每秒 40 个词元，配上草稿模型后为 178。用公布的整数相除得到 4.45，按一位小数表述约为 4.5 倍。这个数字属于该团队的设备、运行环境和采样配置。

一个小模型先提出若干后续候选，目标模型再一起检查。候选可以分叉成一棵树。同一个前缀下摆了三种续写，最终交给用户的句子只会沿一条路径往前走。评估日志里如果只记“验证过多少节点”，屏幕上看起来就能快得惊人。

## 第一张表给每一轮计时

把候选、接受和交付分成三列。这里人为约定，每轮除了被接受的候选，还交付一个由目标模型给出的词元。这是本次算例的记账规则。真实实现遇到停止标记、截断或不同验证策略时，请以实际交付的计数为准。

| 运行与轮次 | 候选 | 接受 | 交付 | 用时 |
| --- | ---: | ---: | ---: | ---: |
| A1 | 6 | 4 | 5 | 25 毫秒 |
| A2 | 6 | 1 | 2 | 75 毫秒 |
| B1 | 6 | 4 | 5 | 60 毫秒 |
| B2 | 6 | 4 | 5 | 100 毫秒 |

A 的第一轮每秒 200 个，第二轮约 26.7 个。用未舍入的速率算术平均，得到约 113.3。可第二轮占了总时间的四分之三。给两轮相同的权重，会低估慢速那一轮对总用时的影响。把 7 个实际交付的词元除以总计 0.1 秒，结果才是 70。

## 把平均方式也打印出来

保存为 `DraftLedger.java`，在 JDK 17 下执行 `java DraftLedger.java`。先核对 A 的 `accepted`。两轮采纳了 4 + 1 个，除以两轮就是开头的 2.5，除以一共提出的 12 个，才是程序打印的 41.7%。这里各轮依次进行，用时可以相加。`mean` 是逐轮速率的平均值，`overall` 看整段。

```java
import java.util.*;

public class DraftLedger {
    record Round(int proposed, int accepted, int committed, long ms) {}

    static void report(String name, List<Round> rows) {
        long proposed = 0, accepted = 0, emitted = 0, elapsed = 0;
        double sumRates = 0;
        for (var r : rows) {
            if (r.proposed < r.accepted || r.accepted < 0 ||
                r.committed < r.accepted || r.ms <= 0)
                throw new IllegalArgumentException("inconsistent round");
            proposed += r.proposed;
            accepted += r.accepted;
            emitted += r.committed;
            elapsed += r.ms;
            sumRates += 1000.0 * r.committed / r.ms;
        }
        if (proposed == 0 || elapsed == 0) throw new IllegalArgumentException();
        System.out.printf(Locale.ROOT,
            "%s accepted=%.1f%% tokens=%d time=%dms mean=%.1f overall=%.1f%n",
            name, 100.0 * accepted / proposed, emitted, elapsed,
            sumRates / rows.size(), 1000.0 * emitted / elapsed);
    }

    public static void main(String[] args) {
        report("A", List.of(new Round(6, 4, 5, 25), new Round(6, 1, 2, 75)));
        report("B", List.of(new Round(6, 4, 5, 60), new Round(6, 4, 5, 100)));
    }
}
```

```text
A accepted=41.7% tokens=7 time=100ms mean=113.3 overall=70.0
B accepted=66.7% tokens=10 time=160ms mean=66.7 overall=62.5
```

## 候选树再长一点，值不值得

B 比 A 多交付了 3 个词元，也多花了 60 毫秒。照 A 原来的速度，60 毫秒够交付 4.2 个。这样一算，B 慢在哪儿就清楚了。

要是让 A 多试几条分支，能多交付两个词元呢？总共 9 个，想保住每秒 70 个，整段最多用 9 ÷ 70 秒，约 128.57 毫秒。扣掉原来的 100 毫秒，新增工作只分到约 28.57 毫秒。将页首控件设成 9 个词元、129 毫秒，结果会落到原速率以下。

在设备上做对照，我会保存提示词、采样参数、模型与量化版本，交替运行两组配置，记录发热后的轮次。流水线若允许起草和验证重叠，整段用时应从同一个单调时钟取起止差。首词等待和完整请求耗时另列，短回复尤其值得看这两项。

本页的 Java 输出来自本地运行，控件复算的是手工数据。我没有在上述手机上复测厂商成绩。

## 原始测量与延伸练习

[Liquid AI · LFM3 / DFlash2 · 2026-12-21](https://huggingface.co/blog/LiquidAI/lfm3-dflash2)

[输入很长时，怎样把预填充时间算回来](/zh/blog/llm-prefill-decode-crossing/)

[下载本期练习代码和实测输出](/downloads/objectnotfound-labs-20261226.zip) · `DraftLedger.java`

## 读后有感

A1 那一栏，每秒 200 个词元。真想让它多跑一会儿，可它只干了 25 毫秒就下班了。A2 接手，花 75 毫秒送来两个词元。这张成绩单要是只印第一行，我大概会高兴得早了点。

## 思考

两份回答都在第十秒显示完。甲先蹦出一个“好”字，等了半天才接上后半句。乙晚点开口，第一句却先到齐。要把这两种等法记下来，除了结束时刻，秒表还得按哪两次？
