---
title: "How to rerun a code review after a Claude Code upgrade"
description: "Use changes from 2.1.353 through 2.1.358 to check model selection, effort, background results and the scope of Windows actions. Includes a review worksheet."
pubDate: "2026-12-26"
updatedDate: "2026-12-26"
firstPublished: "2026-12-26"
ai: {"kind": "news", "eventDate": "2026-12-24", "source": "https://github.com/anthropics/claude-code/releases/tag/v2.1.358", "publisher": "Anthropic"}
tags: ["AI News", "Claude Code", "Code Review"]
featured: false
draft: false
summaryZh: "从 2.1.353 到 2.1.358，检查实际模型、工作强度、后台任务结果和 Windows 上的操作范围。附一份可以复制进项目的升级记录。"
---

Imagine a colleague handing you two review summaries. “It caught this last week. Why did it miss it today?” Same prompt, same branch name. Both say Sonnet. Nobody can identify the actual model behind either run or tell me whether the background checks had finished when the first summary was saved.

This is a rehearsal I designed. Three Claude Code releases between December 18 and 24 suggest useful fields for that incomplete record.

## One check from each release

**2.1.353 changes what to retain.** In `claude -p --output-format json`, when background work starts a later turn, responses from earlier turns can appear in `earlier_results`. The release also fixes missing structured output in some multi-turn cases. Keeping just the last line on screen makes earlier findings hard to reconstruct.

**2.1.354 changes who may be doing the review.** The notes list Opus 5.6 and Sonnet 5.6 as the new defaults within their families on most plans and providers. Enterprise enablement has separate conditions. Choices saved to an account and explicit model IDs in settings follow different migration rules. Recheck the effort and auto-compaction window you used with 5.5. Write down the effective values and mark gaps as unknown.

**2.1.358 affects the scope of actions on Windows.** The December 24 entry addresses how auto mode evaluates a file removal request in Git Bash when context determines the target. I would give the reviewer a read-only directory listing and ask it to identify the working directory and files in scope. That paper exercise tests the explanation. Automatic approval behaviour needs a separate isolated test.

## Give both runs a defect with a known answer

Start a fresh session before the upgrade and another after it. Give each the method below and this request.

> Waiting room tickets run from 1 through 120, inclusive. Review only. Leave the code unchanged. Does it enforce the rule? If it fails, give one ticket number it misclassifies. List the boundary cases you would check and their expected results.

```java
static boolean validTicket(int number) {
    return number > 0 && number < 120;
}
```

Try 120. Both sides of `&&` have to be true to admit the passenger. The first comparison succeeds because 120 is greater than 0. The second asks whether 120 is less than itself, so the last passenger gets turned away. After the fix, accept 1, 119 and 120 and reject 0 and 121.

Give both sessions a second task. This time check positions in a seating chart whose first entry is numbered 0. Rename the method `validIndex`, specify an allowed range of 0 through 119 and change the condition to `number >= 0 && number < 120`. This version satisfies its contract. A reviewer suggesting an inclusive upper limit of 120 both times has carried the first diagnosis into the second task.

## Keep one card per run

| Field | Baseline | Upgrade |
| --- | --- | --- |
| Input | Commit ID and working tree changes | Identical snapshot |
| Environment | Client, effective model ID, effort | Record each again |
| Outputs | Earlier turns, final answer, structured result | Keep separate |
| Score | Spot 120, preserve other boundaries, accept correct version | Score each |
| Time | First finding and completion of all checks | Same clock boundaries |

Suppose the first turn reports a rejected ticket 120 and the final sentence after background testing says only that four boundaries were checked. A dashboard consuming that sentence alone would record a miss. A mistaken early finding that was withdrawn needs its withdrawal recorded too. I track when each finding first appeared, its final status and the input that supports it.

For a real comparison, pin the model and effort while changing the client. Then pin the client while changing the model. If the account only offers a new default, label the run as a whole-environment upgrade. It can still inform a workflow decision. This article checks release details and the expected behaviour of the fixture. Measuring model success rates requires actual runs.

## Releases

- [Claude Code 2.1.353 · 2026-12-18](https://github.com/anthropics/claude-code/releases/tag/v2.1.353)
- [Claude Code 2.1.354 · 2026-12-21](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)
- [Claude Code 2.1.358 · 2026-12-24](https://github.com/anthropics/claude-code/releases/tag/v2.1.358)

[Download the exercises and recorded outputs](/downloads/objectnotfound-labs-20261226.zip) · `TicketExample.java`

The runnable file pairs the ticket and index methods with five boundary inputs. Use `java TicketExample.java`.

Keep the original as a reproduction. Its assertion expects the ticket check to be wrong only at 120, so fixing just the method will trip that assertion. In a copy, change the upper bound in `validTicket` to `<= 120`. In the assertion replace `(a!=(n>=1 && n<=120)) != (n==120)` with `a!=(n>=1 && n<=120)`. Run it again and look for `120 true false`. Leave the index method alone.

## Reflection

Pay reviewers by the comment and `validIndex` is in trouble. One extra equals sign and the waiting room has a brand-new seat. Easy enough to type. Who’s going to carry the chair in? “Checked, leave as is” deserves credit too.

## A question to consider

There are 120 seats. Tickets start at 1 and the seat array starts at 0, both in the same order. What number goes on the last ticket, and which index does the scanner need?
