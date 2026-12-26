---
title: "Spring AI 2.1.1 修了一个 STOP，聊天窗口为什么会提前关掉？"
description: "用 Java 17 模拟三段回复，分清候选答案的结束原因和网络流结束，并给空流、中断和截断各留一个测试。"
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["技术长文","Java","Spring AI","Gemini"]
featured: false
draft: false
---

给车站的问答窗口发一句“哪趟车到了”，屏幕刚打出 `train`，发送按钮就重新亮了。后台其实还收到了 `9` 和 `arrives`。如果界面把第一个带 STOP 的片段当成整条消息，后半句就永远留在日志里了。

## 缺省值也能改变一条消息的寿命

[Spring AI 的问题记录 #7450](https://github.com/spring-projects/spring-ai/issues/7450)描述了一个具体路径。Gemini 的中间片段可能缺少结束原因，适配代码为缺失的值填入 STOP。下游看到的每一片都像是已完成。[2.1.1 发行说明](https://github.com/spring-projects/spring-ai/releases/tag/v2.1.1)把这项修复列在 #7453 下。

排查时先记三列，分别是片段序号、候选答案自带的原因，以及订阅者最终收到的完成或错误信号。把三列分开，才能知道是谁先宣布结束。日志可以只记每段长度，避免把用户的整段对话写进去。

## 把前端的保存条件写成一道小测试

把下面的代码存为 `ReplyCheck.java`，用 `java ReplyCheck.java` 运行。这个 Java 17 示例用单个候选答案模拟文本回复，`completed` 表示订阅是否正常结束。字符串是测试夹具里的值，接入 SDK 时先做一次实际字段映射。

```java
import java.util.List;

public class ReplyCheck {
    record Part(String text, String reason) {}

    static String read(List<Part> parts, boolean completed) {
        var text = new StringBuilder();
        String reason = null;
        for (var p : parts) {
            if (p.text() != null) text.append(p.text());
            if (p.reason() != null) reason = p.reason();
        }
        if (!completed) return "INTERRUPTED";
        if (text.isEmpty()) return "EMPTY";
        if ("STOP".equals(reason)) return "READY " + text;
        return "CHECK " + (reason == null ? "UNKNOWN" : reason);
    }

    public static void main(String[] args) {
        var start = new Part("train ", null);
        var end = new Part("arrives", "STOP");
        System.out.println(read(List.of(start, new Part("9 ", null), end), true));
        System.out.println(read(List.of(start), false));
        System.out.println(read(List.of(), true));
        System.out.println(read(List.of(start, new Part("", "MAX_TOKENS")), true));
        System.out.println(read(List.of(start), true));
    }
}
```

第一行应该是 `READY train 9 arrives`。接下来四行分别是 `INTERRUPTED`、`EMPTY`、`CHECK MAX_TOKENS` 和 `CHECK UNKNOWN`。把首段的 `null` 故意换成 `"STOP"`，最后一行会变成 `READY train `。这条用例抓住了错误默认值，即使完整三段恰好都能显示。

## 接回页面时保留两份状态

页面可以把每段文字追加到草稿。收到正常完成信号后，再依据结束原因决定是否写进正式历史。遇到断线，保留已显示的前缀并标记中断。若产品支持工具调用或多个候选，按调用和候选分别维护状态，给工具参数单独做完整性检查。这里的五条测试只覆盖单路文本。

## 读后有感

车站屏幕只剩一个 train，急着接人的我连第几趟都猜不出来。更值得留下的是最后那条样本，字到了，连接正常结束，结束原因却空着。让这个字段保持为空，界面就能把“收到文字”和“确认完成”分开告诉我。

## 思考

最后几个字已经出现，完成信号还没到，你恰好按下停止。刷新以后，你希望历史记录保留哪些文字，旁边又写个什么状态？
