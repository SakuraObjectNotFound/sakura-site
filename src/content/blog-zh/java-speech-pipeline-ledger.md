---
title: "从一段录音到一条能播放的语音回复"
description: "把切帧、分段、转写和播放串在一起，查清一句话在哪一步被重复或截断。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI Engineering", "AI News", "langchain4j"]
draft: false
---

录十秒钟的数数声，在第 5 秒念一个“七”。截出前六秒和后六秒，分别送去转写。第一段从 0 秒开始，第二段从第 4 秒开始。第 4 秒到第 6 秒这两秒录音，转写程序听了两遍。

假设两份转写都标得很准。第一份说“七”在第 5 秒，第二份说在第 1 秒。把各段的起点加回去，0 + 5 和 4 + 1，指的都是原录音的第 5 秒。先保留两份原始结果，再把位置重合的词挑出来核对。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-ai-workshop-audio-frames`，运行 `java Demo.java`，把结果和 `expected.txt` 比对。前三节可以用包里的程序核对帧数、窗口和错误率。最后一节需要一段实际的语音响应，以及能播放它的客户端。

<span id="case-java-ai-workshop-audio-frames"></span>

## 两个音频包单独算都没有帧

把录音放大来看，波形是由一个个采样点记下来的。这段程序每次取连续 400 点算一帧，下一帧的起点往后挪 160 点。现在有 560 点，切成两包，每包 280 点。单独看哪一包都不够一帧，连起来却能算两帧。第一包看完，该留下多少点等第二包？

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"399","400","560"}) {
            System.out.println(Math.max(0, Integer.parseInt(s)<400 ? 0 : 1+(Integer.parseInt(s)-400)/160));
        }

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
    }
}
```

```text
0
1
2
keep 280
frame 0
frame 160
keep 240
frame 320
keep 240
```

前三行先算整段有 399、400、560 点时能出几帧。再看 `keep 280`，第一包得全留下。第二包来了，第一帧取第 0 到 399 点，第二帧取第 160 到 559 点。下一帧从 320 起算，所以 320 到 559 这 240 点还得留着。等第三包再送来 160 点，正好凑够 400。

我会随机改变分包位置，对比每一帧的起点序列。结束时剩下的 240 点在无补零约定下不成帧，若要补齐，必须把尾帧另行标记。

完整示例 · `java-ai-workshop-audio-frames/Demo.java`

<span id="case-java-ai-workshop-overlap-stride"></span>

## 最后一块恰好到头，还需要再切吗

同样是留一截给下一段，切文字时也会遇到。假设把转写稿编进索引，末尾一段每次检索都占两个名额。用一篇 224 个词元的文档复现。每块最多 128 个，前后重叠 32 个，写出各块的起止位置。记号 `0..128` 指从 0 到 127，右端点不算在内。

```java
int size = 128, length = 224;
for (int overlap : new int[]{32, 128}) {
    if (overlap < 0 || overlap >= size) {
        System.out.println("invalid");
        continue;
    }
    for (int start = 0; start < length; start += size - overlap) {
        int end = Math.min(start + size, length);
        System.out.println(start + ".." + end);
        if (end == length) break;
    }
}
```

**完整程序输出的第 4 至 6 行**

```text
0..128
96..224
invalid
```

第二块从 96 开始，到 224 已经收齐全文。只按起点是否越界来循环还会切出 192 到 224，这 32 个词元完全包含在上一块里。另一组让重叠等于块长，步长变成零，入口检查提前拦住了死循环。

把总长度改成 225，第三块就有了存在的理由。我的测试会同时断言相邻块没有空洞、每块至少带来一个新词元、空文档零输出。

完整示例 · `java-ai-workshop-overlap-stride/Demo.java`

<span id="case-java-ai-workshop-edit-wer"></span>

## 短录音的一处错，能把平均值推多远

一条两词口令错了一个词，一段 98 词的访谈也错一个词。测试同事给出两个错误率，一个超过四分之一，一个只有百分之二。我先分别算出两条录音的分母。

```java
double perClip = (1.0/2 + 1.0/98) / 2;
double pooled = (1.0+1) / (2+98);
System.out.printf(Locale.ROOT, "%.2f%% %.2f%%%n", perClip*100, pooled*100);
int inserted = 25;
System.out.println((20 + inserted) + " " + inserted/20.0);
```

**完整程序输出的第 4 至 5 行**

```text
25.51% 2.00%
45 1.25
```

词错误率（WER）把需要替换、删除、插入的词数加起来，除以参考稿的词数。两段各算一次再平均，短口令占一半权重，结果约为 25.51%。合在一起算，百词错两词，只有 2%。

最后一行，参考稿 20 个词全在，转写里还多了 25 个，共 45 个。分母仍是原稿的 20，25 ÷ 20 = 1.25。错误率可以超过 100%。

如果产品靠口令触发操作，我还会单列整句正确率。访谈再长，也替那条错掉的指令按不了正确按钮。两种口径都要先固定标点、数字和分词规则。

完整示例 · `java-ai-workshop-edit-wer/Demo.java`

<span id="case-release-lab-tts-response-playback"></span>

## 验证 Java 语音回复，从响应头一直查到播放器

LangChain4j 1.18.0 增加了 OpenAI 文字转语音支持。HTTP 调用成功之后，仍要查音频字节有没有按正确格式送到播放器。 [langchain4j/langchain4j 1.18.0 · 2026-07-17](https://github.com/langchain4j/langchain4j/releases/tag/1.18.0)

### 声音可以播放之前

先在本地取一段自己录的短音频当作测试响应，把它送过应用实际的输出路径，记录字节长度、内容类型和播放器读到的时长。再用截去一半的副本试一次，观察界面如何显示解码失败或提前结束。若项目已有获准使用的语音样本，可把同样的检查交给真实响应。文件扩展名本身不能证明编码。

## 参考资料

- [Java 17 · JLS 15.17.2](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.2)
- [Java 17 · JLS 15.18](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.18)
- [Hugging Face · Word error rate](https://huggingface.co/learn/audio-course/en/chapter5/evaluation)

## 读后有感

真要验收删重，我想请同一个人录两遍。头一遍念“七”，第二遍念“七七”。两份转写要是都整整齐齐交来一个“七”，第二遍就白费了人家一口气。

## 思考

两段转写里的“七”映回原录音，标出的起点只差 80 毫秒。现在把这两处连同前后各一秒剪出来。听见什么才肯删掉第二个“七”？如果刚好有杂音盖过去，怎么留给下一个人复核？
