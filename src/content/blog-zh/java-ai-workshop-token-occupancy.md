---
title: "把提示词占用换算成上下文百分比"
description: "提示词先把座位占了，留给回答的还有多少？同一个 4096 词元窗口，界面需要在用户发送前展示已用百分比。例子只接收分词器给出的实际计数。"
pubDate: 2026-09-11
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-09-11，本文首次发布于 2026-12-12。

同一个 4096 词元窗口，界面需要在用户发送前展示已用百分比。例子只接收分词器给出的实际计数。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1024","2048","4096"}) {
            System.out.println(100L * Integer.parseInt(s) / 4096);
        }
    }
}
```

## 核对输出

```text
25
50
100
```

## 给回答预留座位以后，资料还能放几段

一个 4096 词元的窗口要装下系统指令和格式开销 320、用户原问 164、历史 1500，还要留出 512 给回答。检索返回三段按相关性排好的证据。最后一段一定要扔掉吗？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
int remaining = 4096 - 320 - 164 - 1500 - 512;
for (int cost : new int[]{900, 750, 600}) {
    if (cost > remaining) {
        System.out.println("skip " + cost);
        continue;
    }
    remaining -= cost;
    System.out.println("left " + remaining);
}
```

**新增输出**

```text
left 700
skip 750
left 100
```

扣除固定开销后还剩 1600。第一段入场后，第二段只超了 50，却塞不进去。继续检查第三段就能再利用 600。若第二段恰好是答案的唯一出处，可以反过来从旧对话里腾出 50，保留前两段。

先标出必须保留的事实和原问，再考虑压缩历史。最后用目标模型的分词器重算拼接后的完整请求，把段落标题、引用编号和分隔符一起带上。

## 资料与延伸阅读

- [把证据放进固定上下文预算](/zh/blog/java-rag-context-pack/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [计算无补零音频窗口的帧数](/zh/blog/java-ai-workshop-audio-frames/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

这是整数百分比，阈值判断应该使用原始计数，舍入后的数字只用于显示。

## 思考

提示词已经占满上下文，还要为回答留出 512 个词元。哪部分输入可以先缩短，又能保留原问题？
