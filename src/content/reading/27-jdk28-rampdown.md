---
category: "technology"
weight: 27
titleEn: "Testing an AI Client During JDK 28 Rampdown"
titleZh: "从 JDK 28 的十二月来信开始做兼容性测试"
descriptionEn: "Replay a reply that cuts off just before the final event. Can the client still tell a dropped connection from a complete answer when you change JDKs?"
descriptionZh: "同一段回复在结束前断开。换个 JDK，客户端还能分清是答完了，还是断流了？"
bylineEn: "OpenJDK Quality Outreach · Reading Room notes"
bylineZh: "OpenJDK Quality Outreach · 阅读室导读"
signalEn: "December engineering newsletter"
signalZh: "十二月技术通信"
sourceLabelEn: "Read the Inside Java announcement"
sourceLabelZh: "阅读 Inside Java 发布页"
readBasisEn: "Based on the December Quality Outreach newsletter. The replay exercise is our own."
readBasisZh: "依据十二月 Quality Outreach 通信整理；兼容性实验由阅读室设计。"
authorNoteEn: "Both lines tell me to click Save. Even the quotation marks and full stop match. I nearly dropped the last column of my comparison table. Then I read one line further. One run had seen an end event. All the other one had seen was the connection closing."
authorNoteZh: "两行“请点”后面都跟着带引号的“保存”，连句号也没少。我差点就把对照表最后一栏删了，反正文字一样嘛。幸好再往下看了一行。一边等到了结束事件，另一边等到的只是连接断了。"
questionEn: "The client mistakes a dropped connection for completion under both JDKs. The upgrade fixes another urgent problem. If you ship on schedule, which check can you sign off and which still belongs on the list?"
questionZh: "旧版和待测版都把断流当成完成，升级又修好了另一个急用的问题。若决定照常发布，验收记录里哪一项能签字，哪一项还得留着？"
sourceUrl: "https://inside.java/2026/12/09/quality-heads-up/"
sourceDate: "2026-12-09"
publicDomain: false
---
## A date for compatibility testing

The December OpenJDK newsletter reported that JDK 28 had entered Rampdown Phase One. General availability was then scheduled for 9 March 2027. Maintainers could try an early-access build to compare client behaviour. [Read the newsletter](https://www.eclipse.org/lists/jetty-dev/msg03786.html).

Start with a small puzzle. A customer sees the same reply twice, telling them to click Save. One response finished normally. The other connection dropped. Can you tell which was which from the text alone?

## Replay a small response

Here’s an experiment for the reading room. Stand in for the model with a local HTTP service that sends a fixed sequence of server-sent events (SSE). In this exercise the client may mark the reply complete only after receiving an explicit end event.

The first event carries the Chinese text “请点”. The second adds the button label “保存” and a full stop. Put straight double quotes around the label and escape them in the JSON string on the wire. The third event marks the end.

Prepare two fixtures. Send all three events in one. Close the connection after the second event in the other. Both should produce the identical text 「请点"保存"。」, meaning “Click Save.” Changing only the ending lets you test how the client decides it’s finished.

| Fixture | Expected event count | Expected reason for stopping |
| --- | --- | --- |
| Complete | 3 | End event received |
| Interrupted | 2 | Connection lost before the end event |

Run both fixtures under the current JDK and the candidate JDK, four runs in all. Keep dependencies and options fixed. Record the full build number, event count, assembled text and termination reason for each run. Check each result against the table before comparing versions.

If the client under both JDKs reports a complete reply after the connection drops, you’ve found a defect. You haven’t yet implicated the upgrade. If only one run garbles a Chinese character or a quotation mark, reduce the fixture to the few chunks that still reproduce the difference.
