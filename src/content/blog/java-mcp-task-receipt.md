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

Suppose an editor clicks Export. The reports page records request E42. Codex uses MCP to talk to the tool service, which returns task ID T9 for progress checks in that connection. If the export produces a file, the file gets its own ID, F12.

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

Read the three `completed` lines together. A `true` in column two means a result arrived. Look one column further. A second `true` flags a tool error, such as an open accounting month. In the next row the flag is absent and the program sends us to inspect the file (`INSPECT`). A `false` in column two means we lack the result itself (`CHECK`).

At `INSPECT` my test directory already holds a November manifest for E41 with 120 rows. The new receipt says December, E42, zero rows. If December had no transactions, picking the highest row count would send the November report. File size can’t tell us the month either.

Match the export ID and month, compare the manifest count with this query’s result count and check that the intended reader can open the file. For `input_required` show outstanding requests from the task. After a disconnect, try `tasks/get` for T9 in its original context. If the ID has expired, consult the business record for E42 before deciding whether to submit again.

I ran the seven assertions on JDK 17. They cover local routing. Reconnection, extension negotiation and file delivery need a separate run against the service you use.

## Versions and references

[Codex 0.180.0 · 2026-12-23](https://github.com/openai/codex/releases/tag/rust-v0.180.0) · [MCP Tasks · 2026-07-28](https://tasks.extensions.modelcontextprotocol.io/specification/2026-07-28/tasks)

[Download the exercises and recorded outputs](/downloads/objectnotfound-labs-20261226.zip) · `TaskReceipt.java`

## Reflection

November has 120 rows and December has none. Give me half a minute to tidy up the Downloads folder and I could easily delete the very report everyone’s been waiting for. I’d like E42 right there in the filename.

## A question to consider

December really had no transactions. The manifest for E42 says zero rows, but the downloaded file won’t open. Write a progress update that explains both facts and gives your colleague a place to start looking.
