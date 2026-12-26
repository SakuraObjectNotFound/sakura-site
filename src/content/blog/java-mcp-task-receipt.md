---
title: "Codex finished the MCP task. Is the report ready to download?"
description: "Read seven Java 17 fixtures to separate progress, tool errors and the checks that belong before a download button."
pubDate: "2026-12-26"
firstPublished: "2026-12-26"
tags: ["Java", "MCP", "Codex", "AI Engineering"]
featured: false
draft: false
summaryZh: "拿一次月报导出拆解长任务的进度、工具错误和文件验收。用七条可运行的 Java 17 样例，决定界面下一步显示什么。"
---

I left space on a reports page for a button labelled “Download December”. On the first rehearsal the progress bar filled and the tool replied that the accounting month was still open. A page watching only for completed could easily offer the file left over from November.

The December 23 release notes for Codex 0.180.0 describe live progress and tracking of long-running MCP tasks in both the terminal interface and `codex exec`. That gave me a reason to move the button one step later. Progress tells me when to read the receipt. I still need to check the file.

## Put three identifiers on one line

Suppose an editor requests an export. Our application assigns E42 to the business request. The tool service supplies task ID T9 in the connection context. The eventual file has ID F12.

| Available IDs | What the page can do | Evidence still needed |
| --- | --- | --- |
| E42 | Show the requested month and scope | Acceptance by the service |
| E42, T9 | Check progress with the original service and session | Final result |
| E42, T9, F12 | Read the returned file manifest | Month, row count and availability |

After a reload I want the application to recover that row. Storing just a running flag can leave a reader facing another create button and a second job.

## Two levels of success

This exercise uses the July 28, 2026 edition of the MCP Tasks extension. Check the extension negotiated by your client and server. The Codex notes describe the user experience. I designed the following fixtures for a Java application.

A task marked `completed` has a result. For a tool call, that result can carry `isError: true`. An open accounting month is one possible business reason. A JSON-RPC error during execution leads to `failed`. One response calls for an explanation to the editor, the other for a diagnostic at the call boundary.

Save this as `TaskReceipt.java` and run `java TaskReceipt.java`. Assume structural validation has already happened. The columns are status, presence of a result object and the tool error flag. In this adapter null stands for an omitted flag. A real parser must also check field types.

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

## Test the last click

INSPECT sends the application to file validation. Seed the directory with a November manifest for E41 containing 120 rows. Return a December receipt for E42 with zero rows. December could legitimately have no transactions. Picking the largest file or the most rows would select the wrong month.

Match the export ID and month, compare the manifest count with this query’s result count and check that the intended reader can open the file. For `input_required` show outstanding requests from the task. After a disconnect, try `tasks/get` for T9 in its original context. If the ID has expired, consult the business record for E42 before deciding whether to submit again.

I ran the seven assertions on JDK 17. They cover local routing. Reconnection, extension negotiation and file delivery need a separate run against the service you use.

## Versions and references

[Codex 0.180.0 · 2026-12-23](https://github.com/openai/codex/releases/tag/rust-v0.180.0) · [MCP Tasks · 2026-07-28](https://tasks.extensions.modelcontextprotocol.io/specification/2026-07-28/tasks)

[Download the exercises and recorded outputs](/downloads/objectnotfound-labs-20261226.zip) · `TaskReceipt.java`

## Reflection

That green tick is quick off the mark. It lights up when the check finishes. Only when I reach for the file do I find out December’s books are still open. Even with two December reports on my laptop, which one has E42 on it?

## A question to consider

You rerun the December report on your phone. The export ID, month and row count match the manifest on your laptop, but the file won’t open. What can the tick honestly say? What should happen to the download button?
