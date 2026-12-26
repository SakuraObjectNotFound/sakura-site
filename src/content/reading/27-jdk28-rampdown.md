---
category: "technology"
weight: 27
titleEn: "Testing an AI Client During JDK 28 Rampdown"
titleZh: "从 JDK 28 的十二月来信开始做兼容性测试"
descriptionEn: "A new JDK and a different model reply. Replay the same saved answers to take some guesswork out of compatibility testing."
descriptionZh: "JDK 升级了，模型回答也变了。先把旧答案存好，看看兼容性测试能少猜几回。"
bylineEn: "OpenJDK Quality Outreach · Reading Room notes"
bylineZh: "OpenJDK Quality Outreach · 阅读室导读"
signalEn: "December engineering newsletter"
signalZh: "十二月技术通信"
sourceLabelEn: "Read the Inside Java announcement"
sourceLabelZh: "阅读 Inside Java 发布页"
readBasisEn: "Based on the December Quality Outreach newsletter. The replay exercise is our own."
readBasisZh: "依据十二月 Quality Outreach 通信整理；兼容性实验由阅读室设计。"
authorNoteEn: "The result that worries me is two green ticks. Leave out the final event and both runtimes happily accept half a reply. If the ticket asks only whether the upgrade broke anything, I can clock off. Who tells the reader there was meant to be something after “please make sure you”?"
authorNoteZh: "最叫我犯难的结果，恐怕是两边都亮绿灯。少了结束事件，两个版本却都把半截话当成完整回答。要是工单上只问“升级有没有引入新问题”，我打个勾就能收工。可下回谁来告诉读者，那句“请务必”后面还少了半行？"
questionEn: "Both JDKs mistake a truncated reply for a complete one, and another fix in the upgrade is urgent. What would have to be in place for you to ship on schedule?"
questionZh: "断流误报成功在旧版也能复现，升级修复的另一个问题又等不得。你会在什么条件下照常发版？"
sourceUrl: "https://inside.java/2026/12/09/quality-heads-up/"
sourceDate: "2026-12-09"
publicDomain: false
---

## A date for compatibility testing

The December OpenJDK newsletter reports that JDK 28 has entered Rampdown Phase One. At the time of the announcement, general availability was scheduled for 9 March 2027. For maintainers of Java clients, the early-access builds offer a window for compatibility testing. [Read the newsletter](https://www.eclipse.org/lists/jetty-dev/msg03786.html)

## Replay a small response

Start with a fictional support request. Have a local HTTP service emit three fixed SSE events: a piece of Chinese text, a piece of text containing an escaped quotation mark, and an end event. Make a second fixture that closes the connection before the end event. Run each fixture on both the current JDK and the candidate JDK, for four runs in all. Compare the two results for each fixture with dependencies and client options held fixed. The comparison covers decoding, completion detection and error handling.

Record the full build number, event count, assembled text and termination reason. If one run drops part of a character, reduce the fixture to the smallest pair of chunks that reproduces it. If both runs report success on a truncated reply, you have still found a defect worth fixing. The comparison just hasn't implicated the upgrade.
