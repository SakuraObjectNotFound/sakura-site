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
authorNoteEn: "If I ask a live model the same question on two JDKs and get different answers, I still have two moving parts. Saving one response lets me take the same bytes back to both runtimes and ask where their handling first diverges. That gives the next engineer something more specific than a ticket saying the model was occasionally wrong."
authorNoteZh: "在两个 JDK 上同时调用在线模型，即使结果不一样，我也说不清是谁变了。把一次回复保存下来再重放，就能拿着同一段字节去问一个具体的问题：两个运行时究竟在哪里开始读出不同的东西？这比在升级单上写一句“模型偶尔答错”更容易交接。"
questionEn: "An old fixture fails on the new JDK. How would you separate a runtime change from a dependency updated on the same day?"
questionZh: "旧版能通过的样本在新 JDK 上失败了。你会怎样区分运行时差异和同一天更新的依赖？"
sourceUrl: "https://inside.java/2026/12/09/quality-heads-up/"
sourceDate: "2026-12-09"
publicDomain: false
---

## A date for compatibility testing

The December OpenJDK newsletter reports that JDK 28 has entered Rampdown Phase One. At the time of the announcement, general availability was scheduled for 9 March 2027. For maintainers of Java clients, the early-access builds offer a window for compatibility testing. [Read the newsletter](https://www.eclipse.org/lists/jetty-dev/msg03786.html)

## Replay a small response

Start with a fictional support request. Have a local HTTP service emit three fixed SSE events: a piece of Chinese text, a piece of text containing an escaped quotation mark, and an end event. Make a second fixture that closes the connection before the end event. Run each fixture on both the current JDK and the candidate JDK, for four runs in all. Compare the two results for each fixture with dependencies and client options held fixed. The comparison covers decoding, completion detection and error handling.

Record the full build number, event count, assembled text and termination reason. If one run drops part of a character, reduce the fixture to the smallest pair of chunks that reproduces it. If both runs report success on a truncated reply, you have still found a defect worth fixing. The comparison just hasn't implicated the upgrade.
