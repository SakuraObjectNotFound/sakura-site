---
title: "检索快了 40 毫秒，为什么用户只省下 20 毫秒？"
description: "重画一条并行请求的时间线，算出两种优化各自影响的等待时间。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
tags: ["技术长文","Java","Latency","Tracing"]
featured: false
draft: false
---

助手收到提问后先准备 10 毫秒，然后同时查知识库、读用户偏好。两份结果都回来，才花 20 毫秒生成展示卡片。有人提了两个改动，都能让一个步骤缩短 40 毫秒。你会先试哪个？

[OpenAI 的性能回归复盘](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast)里，一次排查会把调用记录和部署变化放回时间线上核对。借这个做法，我们给两条并行分支安排一份虚构的时间表。

## 把完成时刻写在纸上

检索跑 90 毫秒，偏好查询跑 70 毫秒。它们都从第 10 毫秒开始，分别在第 100、80 毫秒结束。卡片的起点由较晚的那个决定。用户看到结果时，时钟走到第 120 毫秒。

保存为 `TraceSaving.java`，用 JDK 17 运行 `java TraceSaving.java`。

```java
public class TraceSaving {
    record Run(int setup, int search, int profile, int render) {
        int elapsed() { return setup + Math.max(search, profile) + render; }
        int work() { return setup + search + profile + render; }
    }
    public static void main(String[] args) {
        Run base = new Run(10, 90, 70, 20);
        for (Run run : new Run[]{base, new Run(10, 90, 30, 20),
                                 new Run(10, 50, 70, 20)}) {
            System.out.printf("work=%d elapsed=%d saved=%d%n",
                run.work(), run.elapsed(), base.elapsed() - run.elapsed());
        }
    }
}
```

| 方案 | 各段耗时相加 | 请求耗时 | 用户省下 |
| --- | ---: | ---: | ---: |
| 原始 | 190 | 120 | 0 |
| 偏好查询减 40 | 150 | 120 | 0 |
| 检索减 40 | 150 | 100 | 20 |

`work` 是各阶段持续时间之和，其中可能包含等待。它不能直接当 CPU 用量。第二种改动使检索只需 50 毫秒，偏好查询的 70 毫秒接手了最后一段等待。

## 对照一条真实追踪记录

先找两个子请求各自的开始和结束，再找消费者真正开始读取两份结果的时刻。如果偏好查询排队 30 毫秒才启动，它会在第 110 毫秒结束。此时检索在第 100 毫秒结束，两个结果到齐要等到第 110 毫秒。再加上生成卡片的 20 毫秒，用户实际等了 130 毫秒。把两条分支当作同时启动会少算 10 毫秒。

重放时让两个方案处理同一组请求，按请求先算节省量，再看分布。若偏好结果可以稍后填入，也值得试一次先显示检索卡片，把首次可用和全部完成分别计时。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `TraceSaving.java`

## 读后有感

我会保留表里那一行零。它提醒团队，减少后端负担和让眼前这位读者早一点看到结果，需要各自的验收指标。

## 思考

偏好查询晚启动 30 毫秒时，如果只能选择一个改动，哪一个能让卡片更早出现？
