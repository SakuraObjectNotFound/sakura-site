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
authorNoteEn: "Quotation marks in place. Full stop accounted for. I’d happily sign off on both proofs of 「请点\"保存\"。」 (“Click Save.”) One connection dropped just after the full stop, taking the end event with it. I’d never given much thought to the limits of a full stop’s authority."
authorNoteZh: "两张校样并排放着，都是「请点\"保存\"。」引号没漏，句号也有。交给我校对，两张都肯签字。偏有一份，写完句号就断了线，最后那个结束事件没送到。以前没发觉，句号管得还挺窄。"
questionEn: "Both versions treat a broken stream as complete. A different urgent bug was reproduced on the old version and the candidate passed that same regression test. If the team ships, write one line for each check. Which can be signed off, and which has to stay open?"
questionZh: "两版都把断流当成完成。另一个急用的问题，旧版已经复现，待测版也通过了同一项回归测试。若团队决定照常发布，给两项验收各写一行，哪一行能签通过，哪一行还得挂着？"
sourceUrl: "https://inside.java/2026/12/09/quality-heads-up/"
sourceDate: "2026-12-09"
publicDomain: false
---
## A date for compatibility testing

The December OpenJDK newsletter reported that JDK 28 had entered Rampdown Phase One. General availability was then scheduled for 9 March 2027. Maintainers could try an early-access build to compare client behaviour. [Read the newsletter](https://www.eclipse.org/lists/jetty-dev/msg03786.html).

Start with a small puzzle. A customer sees the same reply twice, telling them to click Save. One response finished normally. The other connection dropped. Can you tell which was which from the text alone?

## Replay a small response

A local test service takes the model’s place. It sends several messages in a single HTTP response using server-sent events (SSE). Try playing the client on paper. Copy the text for the screen on the left. Write “waiting” on the right. Only the agreed end event lets you change that to “complete”.

The first event carries the Chinese text “请点”. The second adds the button label “保存” and a full stop. Put straight double quotes around the label and escape them in the JSON string on the wire. The third event marks the end.

Prepare two fixtures. Send all three events in one. Close the connection after the second event in the other. Both should produce the identical text 「请点"保存"。」, meaning “Click Save.” Changing only the ending lets you test how the client decides it’s finished.

| Fixture | Expected event count | Expected reason for stopping |
| --- | --- | --- |
| Complete | 3 | End event received |
| Interrupted | 2 | Connection lost before the end event |

Run both fixtures under the current JDK and the candidate JDK, four runs in all. Keep dependencies and options fixed. Record the full build number, event count, assembled text and termination reason for each run. Check each result against the table before comparing versions.

If the client under both JDKs reports a complete reply after the connection drops, you’ve found a defect. You haven’t yet implicated the upgrade. If only one run garbles a Chinese character or a quotation mark, reduce the fixture to the few chunks that still reproduce the difference.
