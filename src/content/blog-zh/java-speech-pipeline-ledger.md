---
title: "从一段录音到一条能播放的语音回复"
description: "把切帧、分段、转写和播放串在一起，查清一句话在哪一步被重复或截断。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI Engineering", "AI News", "langchain4j"]
draft: false
---

录一段十秒钟的数数声，恰好在第五秒念出“七”。分别转写前六秒和后六秒，两个窗口分别是 [0, 6) 和 [4, 10)，合计处理 12 秒，其中两秒处理了两遍。若拼接后出现两个“七”，先把各段的本地起点还原到原录音时间轴，保留两份原始结果，再做去重。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-ai-workshop-audio-frames`，运行 `java Demo.java`，把结果和 `expected.txt` 比对。前三节可以用包里的程序核对帧数、窗口和错误率。最后一节需要一段实际的语音响应，以及能播放它的客户端。

<span id="case-java-ai-workshop-audio-frames"></span>

## 两个音频包单独算都没有帧

我把 560 个采样点从中间切开。每包 280 个，单独处理都够不上 400。整段却能开出两扇窗。流式程序得带走多少旧数据，才能和离线结果一致？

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

出一帧只前移 160 点。第二包处理完，窗口起点来到 320，尾部从 320 到 559 共 240 点仍有价值。第三包恰好补足下一窗。若每出一帧就扔掉 400 点，第一帧会正确，后面的时间轴才开始漂移。

我会随机改变分包位置，对比每一帧的起点序列。结束时剩下的 240 点在无补零约定下不成帧，若要补齐，必须把尾帧另行标记。

完整示例 · `java-ai-workshop-audio-frames/Demo.java`

<span id="case-java-ai-workshop-overlap-stride"></span>

## 最后一块恰好到头，还需要再切吗

索引中有一段重复的页脚，每次检索都占两个名额。先用一篇只有 224 个词元的文档复现。块长 128，重叠 32，试着写出每块的左右边界，右端点不包含在内。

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

按录音平均时，两词口令拿走一半权重。汇总编辑次数再除参考词总数时，它只贡献 2% 的分母。最后一行把二十词原稿完整保留，再插入二十五词。错误次数可以超过参考长度，所以 WER 能大于一。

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
