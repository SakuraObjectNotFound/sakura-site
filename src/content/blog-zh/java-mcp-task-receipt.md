---
title: "Codex 跟到任务完成了，为什么导出按钮还得等？用 Java 读懂 MCP 回执"
description: "拿一次月报导出拆解长任务的进度、工具错误和文件验收。用七条可运行的 Java 17 样例，决定界面下一步显示什么。"
pubDate: "2026-12-26"
firstPublished: "2026-12-26"
tags: ["Java", "MCP", "Codex", "AI Engineering"]
featured: false
draft: false
---

我给报表页留了一个空位，准备用来放“下载十二月月报”。第一次演练，进度条跑完，工具返回的却是一句“结算月份尚未关闭”。如果前端只盯着 completed，读者点到的很可能是上个月留下的文件。

12 月 23 日的 Codex 0.180.0 发布说明提到，终端界面和 `codex exec` 都能跟踪长时间运行的 MCP 任务并展示进度。这个变化让我想把下载按钮往后挪一步。进度能告诉我何时去读回执，文件还得单独验收。

## 先把三个编号放到一行

设想编辑点了一次“导出”。报表页把这次请求记作 E42。Codex 通过 MCP 和工具服务打交道，服务回了个任务号 T9，在这次连接里可以凭它查进度。等到真的生成文件，文件另有编号 F12。

| 手里有什么 | 此时可以做什么 | 仍要补的证据 |
| --- | --- | --- |
| E42 | 查看用户想导出的月份和范围 | 服务是否接单 |
| E42、T9 | 对照原服务和会话查询任务进度 | 最终结果 |
| E42、T9、F12 | 读取该次返回的文件清单 | 月份、行数、文件是否可用 |

刷新浏览器时，我希望应用读回这行记录。若只保存了一个布尔值“正在运行”，刷新后又会回到“创建导出”按钮，接下来很容易多交一份任务。

## 一张回执要读两层

这里按 2026 年 7 月 28 日版 MCP Tasks 扩展做练习。接入前应核对客户端和服务端协商的扩展版本。Codex 发布说明讲的是用户能看到的行为，下面的记录是我为 Java 程序设计的测试数据。

协议里的 `completed` 表示任务已有结果。对于工具调用，这份结果可以带 `isError: true`。例如月份尚未关闭，工具正常返回拒绝原因。执行中出现 JSON-RPC 错误则对应 `failed`。一条应提示业务条件，另一条要留给调用层诊断。

把程序存成 `TaskReceipt.java`，执行 `java TaskReceipt.java`。输入已经过结构解析，三列依次为任务状态、是否有结果对象、工具错误标志。例子把标志省略记作 null。真实解析器还要检查字段类型。

```java
import java.util.Objects;

public class TaskReceipt {
    enum Verdict { WAIT, ASK, INSPECT, TOOL_ERROR, RPC_ERROR, STOP, CHECK }

    static Verdict read(String status, boolean resultPresent, Boolean toolError) {
        if (status == null) return Verdict.CHECK;
        return switch (status) {
            case "working"        -> Verdict.WAIT;
            case "input_required" -> Verdict.ASK;
            case "cancelled"      -> Verdict.STOP;
            case "failed"         -> Verdict.RPC_ERROR;
            case "completed"      -> !resultPresent ? Verdict.CHECK :
                Boolean.TRUE.equals(toolError) ? Verdict.TOOL_ERROR : Verdict.INSPECT;
            default -> Verdict.CHECK;
        };
    }

    static void example(String state, boolean present, Boolean error, Verdict want) {
        var got = read(state, present, error);
        if (!Objects.equals(want, got)) throw new AssertionError(got);
        System.out.println(state + " " + present + " " + error + " -> " + got);
    }

    public static void main(String[] args) {
        example("working", false, null, Verdict.WAIT);
        example("input_required", false, null, Verdict.ASK);
        example("completed", true, true, Verdict.TOOL_ERROR);
        example("completed", true, null, Verdict.INSPECT);
        example("completed", false, null, Verdict.CHECK);
        example("failed", false, null, Verdict.RPC_ERROR);
        example("cancelled", false, null, Verdict.STOP);
    }
}
```

```text
working false null -> WAIT
input_required false null -> ASK
completed true true -> TOOL_ERROR
completed true null -> INSPECT
completed false null -> CHECK
failed false null -> RPC_ERROR
cancelled false null -> STOP
```

## 用最后一次点击来验收

把三行 `completed` 挨着读。第二列的 `true` 只说拿到了回执。再向右看，第三列也是 `true`，回执里写的就是工具报错，比如“结算月份尚未关闭”。第三列省略时，这个程序才让你去查文件（`INSPECT`）。第二列若是 `false`，连结果对象都没拿到，得先查回执（`CHECK`）。

到了 `INSPECT`，我的测试目录里有份旧清单，月份 11、编号 E41、120 行。新回执写着月份 12、编号 E42、0 行。十二月确实没有交易的话，按行数挑最大的，正好把十一月的发了出去。文件大小也证明不了月份。

我会要求新回执里的导出编号与月份匹配，核对文件清单和本次查询返回的行数，再验证读者能打开它。对于 `input_required`，呈现任务里尚待回答的请求。对断线中的任务，先在原上下文用 `tasks/get` 查 T9。标识已失效时回查 E42 的业务记录，确认是否已有交付物再决定是否重交。

我在 JDK 17 上运行了这七条断言。它们覆盖本地回执分流。断线恢复、扩展协商和文件下载需要在自己的服务上另测。

## 资料与版本

[Codex 0.180.0 · 2026-12-23](https://github.com/openai/codex/releases/tag/rust-v0.180.0) · [MCP Tasks · 2026-07-28](https://tasks.extensions.modelcontextprotocol.io/specification/2026-07-28/tasks)

[下载本期练习代码和实测输出](/downloads/objectnotfound-labs-20261226.zip) · `TaskReceipt.java`

## 读后有感

十一月那份报表足足一百二十行，十二月这份一行也没有。要我清理下载目录，手快一点，正好把人家等了半天的正本给删了。E42，你还是跟着文件名一道出来吧。

## 思考

十二月确实一笔交易也没有。E42 的清单写着零行，下载的文件却打不开。给同事报个进度，能把“没有交易”和“打不开”说清楚，让他知道下一步该查什么吗？
