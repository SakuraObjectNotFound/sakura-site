---
title: "计算无补零音频窗口的帧数"
description: "窗口长 400 个采样点、步长 160，只保留完整窗口。边界正好多出一个步长时，帧数才会再增加。"
pubDate: 2026-09-03
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

窗口宽 400 个采样点，步长 160。第 559 个点到来时还只有一帧，再收一个就能凑齐第二帧。

## Java 17 · `java Demo.java`

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"399","400","560"}) {
            System.out.println(Math.max(0, Integer.parseInt(s)<400 ? 0 : 1+(Integer.parseInt(s)-400)/160));
        }
    }
}
```

**输出**

```text
0
1
2
```

## 两个音频包单独算都没有帧

我把 560 个采样点从中间切开。每包 280 个，单独处理都够不上 400。整段却能开出两扇窗。流式程序得带走多少旧数据，才能和离线结果一致？

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
int available = 0, start = 0;
for (int packet : new int[]{280, 280, 160}) {
    available += packet;
    while (available >= 400) {
        System.out.println("frame " + start);
        start += 160;
        available -= 160;
    }
    System.out.println("keep " + available);
}
```

**新增输出**

```text
keep 280
frame 0
frame 160
keep 240
frame 320
keep 240
```

出一帧只前移 160 点。第二包处理完，窗口起点来到 320，尾部从 320 到 559 共 240 点仍有价值。第三包恰好补足下一窗。若每出一帧就扔掉 400 点，第一帧会正确，后面的时间轴才开始漂移。

我会随机改变分包位置，对比每一帧的起点序列。结束时剩下的 240 点在无补零约定下不成帧，若要补齐，必须把尾帧另行标记。

## 资料与延伸阅读

- [切块重叠时算清下一块起点](/zh/blog/java-ai-workshop-overlap-stride/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [给向量索引估算原始载荷](/zh/blog/java-ai-workshop-embedding-bytes/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

启用居中补零后需要另一套帧数公式，前处理配置也应写入模型清单。

## 思考

样本数从 400 增到 559，多出的 159 个采样点为什么还凑不出第二帧？
