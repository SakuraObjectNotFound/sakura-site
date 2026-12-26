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
authorNoteEn: "The result that worries me is two green ticks. Leave out the final event and the client still accepts half a reply as complete. If the ticket asks only whether the upgrade broke anything, I can tick a box and go home. Who tells the reader there was meant to be another half a line after “please make sure you”?"
authorNoteZh: "最叫我犯难的结果，恐怕是两边都亮绿灯。少了结束事件，客户端照样把半截话当成完整回答。工单上要是只问“升级有没有引入新问题”，我打个勾就能收工。可下回谁来告诉读者，那句“请务必”后面还少了半行？"
questionEn: "The client reports success on a truncated reply under both JDKs. The upgrade fixes another urgent issue. What would you need in place to ship on schedule?"
questionZh: "两个 JDK 版本下，客户端都把断流报成成功。这次升级又修好了另一个等不得的问题。要满足什么条件，你才肯照常发版？"
sourceUrl: "https://inside.java/2026/12/09/quality-heads-up/"
sourceDate: "2026-12-09"
publicDomain: false
---

## A date for compatibility testing

The December OpenJDK newsletter reports that JDK 28 has entered Rampdown Phase One. At the time of the announcement, general availability was scheduled for 9 March 2027. For maintainers of Java clients, the early-access builds offer a window for compatibility testing. [Read the newsletter](https://www.eclipse.org/lists/jetty-dev/msg03786.html)

## Replay a small response

Start with a fictional support request. Have a local HTTP service emit three fixed SSE events: a piece of Chinese text, a piece of text containing an escaped quotation mark, and an end event. Make a second fixture that closes the connection before the end event. Run each fixture on both the current JDK and the candidate JDK, for four runs in all. Compare the two results for each fixture with dependencies and client options held fixed. The comparison covers decoding, completion detection and error handling.

Record the full build number, event count, assembled text and termination reason. If one run drops part of a character, reduce the fixture to the smallest pair of chunks that reproduces it. If both runs report success on a truncated reply, you have still found a defect worth fixing. The comparison just hasn't implicated the upgrade.
