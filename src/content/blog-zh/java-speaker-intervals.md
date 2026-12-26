---
title: "两个人同时说话，十秒录音能算出十二秒发言吗？"
description: "把多说话人转写结果转成半开区间，用 Java 合并重叠片段，计算录音中有人说话和无人说话的时长。"
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
tags: ["技术长文","Java","Gemini","Speech recognition"]
featured: false
draft: false
---

会议面板写着录音 10 秒，甲说了 6 秒，乙也说了 6 秒。用录音总长减去两个人的发言时长，10 − (6 + 6)，竟算出了“沉默 −2 秒”。两人同时说话的那几秒，算进了谁的账？

Google 在 [Gemini Transcribe 1 的介绍](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)里提到批量转写可以给出词级时间和说话人信息。拿到标记之后，统计口径由应用决定。下面用人工片段模拟分组后的数据，绕过录音上传和模型调用。

## 先在纸上涂一遍

把整段录音画成十个一秒格。甲在 0 到 4 秒、6 到 8 秒发言，乙在 2 到 8 秒发言。分两排涂色，共十二格。现在把两排叠起来，只剩头八格有颜色。最后两格是整场沉默。

保存为 `SpeechUnion.java`，用 Java 17 执行。所有端点都用整数毫秒，起点算在区间里，终点留给下一段。

```java
import java.util.*;

public class SpeechUnion {
    record Span(long start, long end) {}

    static long covered(List<Span> spans, long duration) {
        if (duration < 0) throw new IllegalArgumentException();
        long right = 0, sum = 0;
        for (var s : spans.stream().sorted(Comparator.comparingLong(Span::start)).toList()) {
            if (s.start < 0 || s.end < s.start || s.end > duration)
                throw new IllegalArgumentException(s.toString());
            long begin = Math.max(right, s.start);
            if (s.end > begin) sum += s.end - begin;
            right = Math.max(right, s.end);
        }
        return sum;
    }

    public static void main(String[] args) {
        var a = List.of(new Span(6000, 8000), new Span(0, 4000));
        var b = List.of(new Span(2000, 8000));
        var all = new ArrayList<>(a);
        all.addAll(b);
        long person = covered(a, 10000) + covered(b, 10000);
        long active = covered(all, 10000);
        System.out.println(person + " " + active + " " + (10000 - active));
    }
}
```

## 每次只加尚未覆盖的尾巴

程序先按起点排序。`right` 保存走过的最远终点。新片段若整个落在已有区间内，就没有新增时长。这里用 `Math.max` 更新终点，遇到被包住的短片段时右边界也能保持原位。

打印结果是 `12000 8000 2000`，依次对应累计发言人毫秒、至少一人发言的毫秒和全场静音毫秒。两人重叠的区间是 [2, 4) 和 [6, 8)，共 4 秒。给乙再插入一个 3 到 4 秒的重复片段，三项都应保持不变。把终点改到 10001 毫秒，程序会拒绝越界输入。

只有两个人时，前两项的差正好是同时发言时长。三个人齐声说一秒会产生两秒的差额，所以多人会议若要统计“至少两人同时说话”，需要按时间扫描开始和结束事件，维护当前活跃人数。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `SpeechUnion.java`

## 读后有感

“沉默负两秒”倒是个好提醒。两个人一起说话时，发言柱可以各长一截，墙上的钟却只走一遍。我想把两根柱子下面再放一条十秒的时间轴，看看那四秒重叠到底落在哪儿。

## 思考

发言的起止时间都没动，只把第 6 到第 8 秒里甲的声音错标成了丙。甲的发言时长和全场静音时长，哪一项会变？你会怎么核对？
