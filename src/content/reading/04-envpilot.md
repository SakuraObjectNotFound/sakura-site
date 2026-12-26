---
category: technology
weight: 4
titleEn: "EnvPilot: Learning from Past Software Setup Tasks"
titleZh: "EnvPilot：从过往软件环境配置任务中学习"
descriptionEn: "Can an agent remember yesterday’s setup mishaps? EnvPilot tests the idea on projects in nine languages."
descriptionZh: "昨天配环境踩过的坑，今天能绕开吗？EnvPilot 拿九种语言的项目考智能体的记性。"
bylineEn: "Hanwu Chen, Hanyu Lin, Zhanjiang Yang, and coauthors · arXiv preprint"
bylineZh: "Hanwu Chen、Hanyu Lin、Zhanjiang Yang 等 · arXiv 预印本"
signalEn: "Recent software-engineering preprint · Sep 2026"
signalZh: "近期软件工程预印本 · 2026-09 发布"
sourceLabelEn: "Read the paper record on arXiv"
sourceLabelZh: "阅读 arXiv 论文记录"
sourceUrl: "https://arxiv.org/abs/2609.07357"
sourceDate: "2026-09-07"
readBasisEn: "The abstract reports a 75% Pass@1 score on the 112 instances in AES-Bench."
readBasisZh: "依据论文摘要和基准说明。75% 的 Pass@1 对应 AES-Bench 中的 112 个实例。"
authorNoteEn: "“Changed versions. Works now.” Six months later I’d be cursing whoever wrote that note. Then I’d see my own name and start digging for what I actually changed. Next time I’ll leave out “works now.” That ought to free up room for a command."
authorNoteZh: "“换了版本就好了。”隔了半年翻到这一句，我准得怨写笔记的人太懒。等看见署名是自己，大概要先去查查当时到底换了什么。下回少写一句“好了”，那点地方正好够放条命令。"
questionEn: "The old note only promises a successful compile. This time the build compiles too, but the tests immediately report a missing system library. Would you extend the note or start a separate one? How much should the agent retrieve next time it only needs help compiling?"
questionZh: "旧笔记只说编译通过。这次编译也过了，测试却一启动就报缺少系统库。该给旧笔记补一句，还是另开一条？下回只碰到编译问题，助手该读到哪儿为止？"
publicDomain: false
---
## Why software setup repeats

A new colleague opens a repository and asks which JDK to install. The old setup note says, “Changed versions. Works now.”

A JDK is a Java Development Kit. Its compiler, javac, turns source code into class files. Maven can coordinate compilation, tests and packaging for a project. “Changed versions” leaves the next person guessing which tool to check.

The [EnvPilot paper](https://arxiv.org/abs/2609.07357) asks how much of that detective work an agent can spare the next person. Its system starts with 667 curated records of earlier tasks. Given a new repository, it looks up records that fit the current conditions and draws on them to decide what to try. That first lookup is called retrieval.

## Which version changed?

Here’s a separate experiment we ran for this guide. Make an empty directory and save a file called `Probe.java` containing just `class Probe {}`. In a terminal in that directory, run `javac -version` and then `javac --release 21 Probe.java`. The 21 tells the compiler which Java release to target.

The first command printed `javac 17`. The second reported that release 21 was unsupported. We switched to the compiler from JDK 25, checked that it printed `javac 25.0.5.1` and repeated the compilation command. This time the terminal said nothing. A new file, `Probe.class`, appeared.

If the terminal can’t find `javac`, the compiler hasn’t even checked the target yet. Check that a JDK is installed and its compiler is available in that terminal. If the file appears on your first try, keep that result. There’s no need to switch back to 17 just to see an error. Record your version and the outcome. This empty class checks compilation only. The project tests are still outstanding.

## Reading the benchmark result

The authors introduce AES-Bench, with 112 instances drawn from real GitHub repositories across nine programming languages. Those 112 instances are the test questions. The 667 records are earlier experiences available to the system.

The paper reports a Pass@1 of 75%. A task counts as a success here only if the first attempt passes the benchmark checks. The authors credit both the structure of the records and retrieval informed by the current context. Results on your own projects will depend on repository versions, system environments and what counts as passing.

## Turning setup logs into team knowledge

Start with a familiar repository in a clean environment. Before the agent makes any changes, ask it to identify the record it chose and the evidence in the current repository for using it. Save the command that eventually passed. If all you ran was the compiler, stop at “compiled successfully.”
