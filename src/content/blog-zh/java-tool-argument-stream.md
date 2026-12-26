---
title: "两个 AI 工具同时吐出半截 JSON，Java 应该先拼哪一段？"
description: "重放四个按顺序到达的参数片段，分别找出串线、提前解析和结尾丢失三种错误。"
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["技术长文","Java","Spring AI","Streaming"]
featured: false
draft: false
---

天气助手准备查纽约的天气，同时设置未来两天的查询范围。服务端接连送来四段参数，城市名才写到 New，另一个调用就送来了天数。把每一段都交给 JSON 解析器，第一行就会报错。把四段全塞进一个字符串，又会得到一份谁也没发过的请求。

[Spring AI 2.1.0-RC2](https://github.com/spring-projects/spring-ai/releases/tag/v2.1.0-RC2)列出了工具调用参数的增量传输，[2.0.2 的修订记录](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.2)还涉及工具参数中的无效 JSON。下面把接收端单独拿出来做一次重放，数据结构是为练习设计的。

## 写两张便签

在纸上画两个格子，标成 0 和 1。按表从上往下抄，别漏掉 New 后面的空格。抄到第三行，格子 1 里已经是完整的 `{"days":2}`，格子 0 还欠半个地名。程序在参数收齐时打印格子里的文字。

| 格子 | 片段 | 参数收齐 |
| --- | --- | --- |
| 0 | `{"city":"New ` | 否 |
| 1 | `{"days":` | 否 |
| 1 | `2}` | 是 |
| 0 | `York"}` | 是 |

保存为 `ArgumentTape.java`，用 JDK 17 运行 `java ArgumentTape.java`。

```java
import java.util.*;

public class ArgumentTape {
    record Part(int slot, String text, boolean last) {}
    public static void main(String[] args) {
        var input = List.of(
            new Part(0, "{\"city\":\"New ", false),
            new Part(1, "{\"days\":", false),
            new Part(1, "2}", true),
            new Part(0, "York\"}", true));
        var pending = new HashMap<Integer,StringBuilder>();
        var done = new HashSet<Integer>();
        for (var p : input) {
            if (done.contains(p.slot())) throw new IllegalStateException("late");
            var buf = pending.computeIfAbsent(p.slot(), k -> new StringBuilder());
            buf.append(p.text());
            if (p.last()) {
                done.add(p.slot());
                System.out.println(p.slot() + " " + pending.remove(p.slot()));
            }
        }
        if (!pending.isEmpty()) throw new IllegalStateException("incomplete");
    }
}
```

程序先打印 `1 {"days":2}`，再打印 `0 {"city":"New York"}`。如果习惯对每一段调用 `trim()`，城市就会变成 NewYork。这样的结果仍能通过 JSON 语法检查，测试要比对字段值。

## 给重放加两次故障

删去最后一段，流结束时应当报 `incomplete`。恢复它，再在末尾给格子 1 加一个片段，此时应当报 `late`。这两个检查能区分断流和结束后又收到数据。

真实接入时要先查事件协议。这里的格子只在一个响应内唯一，`last` 代表适配层已识别的完成事件。多个响应并行时还要把响应标识放进键里。每个缓冲区都应有大小上限，收到完成事件后还要解析参数、校验字段，最后才决定能否调用工具。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `ArgumentTape.java`

## 读后有感

New 后面那个空格，留在行尾几乎看不见，删掉就能把 New York 变成 NewYork。给每个调用分一个格子以后，我还会把原始片段连同长度留给测试，免得一行清理空白的代码悄悄改了地名。

## 思考

四段参数刚刚拼完，连接就断了。只看这四段文字，你能肯定天气工具已经运行过吗？还想向工具端查什么？
