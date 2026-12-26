---
title: "语音合成很快，开头怎么还有一截空白？"
description: "用 Java 合成带短促杂音的测试信号，把首包耗时、音频静音和实际听到声音的时间拆开测。"
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
tags: ["技术长文","Java","TTS","Audio"]
featured: false
draft: false
---

一段合成语音开头有一声很轻的“嗒”，然后等了片刻才听到第一个字。工程日志里写着首包已经到达。两边都没说错，计时的起点和终点不一样。

读 [Phonon 的多语言进展](https://huggingface.co/blog/phonon-15-languages)和[小模型发布说明](https://huggingface.co/blog/phonon-small)时，我想给试听表加一列“片头空白”。选模型时先写清具体版本和语言覆盖。小模型公告里那三款列的是英语，不能把整个系列的语言数套到每个权重上。

## 给音频放两个故意的信号

这里只分析解码后的单声道 16 位有符号 PCM。为了让结果可复算，用 16 kHz 的人工数组代替模型输出。第 16 个下标是单点脉冲，第 3200 个下标开始有一段连续的负值。把文件存成 `OnsetClock.java`，用 Java 17 运行。

```java
import java.util.Arrays;

public class OnsetClock {
    static int start(short[] pcm, int threshold, int run) {
        if (threshold <= 0 || run <= 0) throw new IllegalArgumentException();
        int count = 0;
        for (int i = 0; i < pcm.length; i++) {
            count = Math.abs((int) pcm[i]) >= threshold ? count + 1 : 0;
            if (count == run) return i - run + 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int hz = 16000;
        short[] pcm = new short[8000];
        pcm[16] = 3000;
        Arrays.fill(pcm, 3200, 4800, (short) -900);
        for (int run : new int[]{1, 80}) {
            int frame = start(pcm, 500, run);
            System.out.println(frame < 0 ? "quiet" : frame * 1000L / hz + " ms");
        }
    }
}
```

要求一个采样点越线时，结果是 1 毫秒。要求连续 80 个点越线时，第一个合格区间从 200 毫秒开始。80 个点占 5 毫秒，所以判断成立时已经读到了区间末尾。减掉 `run - 1` 才能返回开头。

## 给真实试听留三个时间

用同一个单调时钟记录发出请求、拿到第一段音频、播放器开始消费第一帧的时刻。再单独算音频流中第一个有效声音的位置。播放器在请求后 150 毫秒开始，主信号从文件内第 200 毫秒开始，忽略第 1 毫秒的孤立脉冲，连续播放时大约到 350 毫秒才听见主信号。

真实的人声会频繁过零，连续振幅门槛可能错过整句。把这个人工样本当作时间换算测试。处理录音时可以给每个短窗计算均方根能量，再拿轻声开头、背景声和空白三类片段人工核对。切勿直接用这道练习的阈值裁剪音频。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `OnsetClock.java`

## 读后有感

给这组人工采样点办个抢答赛，第 1 毫秒那声“嗒”赢得干干净净。换道题，让程序复述刚才说了什么，连后面那段连续信号也交不出一个字。

## 思考

换成一句真实的录音，播到半截停了一拍。文件已经完整下载，断网再听，怎样对准同一个位置重放？还要拿什么记录来区分文件里本来就有的停顿和播放器跟不上的停顿？
