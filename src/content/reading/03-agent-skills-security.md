---
category: technology
weight: 3
titleEn: "Malicious Agent Skills in the Wild"
titleZh: "真实环境中的恶意智能体技能"
descriptionEn: "You hired an assistant. Why is it going through the desk drawers? A field study of malicious skills, stolen credentials and hijacked instructions."
descriptionZh: "装个技能，怎么多了一位想翻抽屉的助手？一项社区技能库调查追踪凭据窃取与指令劫持。"
bylineEn: "Yi Liu, Zhihao Chen, Yanjun Zhang, Gelei Deng, Yuekang Li, Jianting Ning, and Leo Yu Zhang"
bylineZh: "Yi Liu、Zhihao Chen、Yanjun Zhang、Gelei Deng、Yuekang Li、Jianting Ning、Leo Yu Zhang"
signalEn: "Agent security research · revised 10 Jun 2026"
signalZh: "智能体安全研究 · 2026-06-10 修订"
sourceLabelEn: "Read the paper on arXiv"
sourceLabelZh: "阅读 arXiv 论文"
sourceUrl: "https://arxiv.org/abs/2602.06547"
sourceDate: "2026-02-06 · revised 2026-06-10"
readBasisEn: "Full paper and dataset description; reported counts refer to the two registries and verification method used by the authors."
readBasisZh: "依据论文全文与数据集说明；统计数字对应作者检查的两个技能库和行为验证方法。"
authorNoteEn: "This study makes a familiar software-supply-chain concern concrete for agent users. A skill can combine prose instructions with executable code, so reviewing only its README leaves part of its behavior unseen. I would treat a skill as code with privileges: inspect its files, understand its network and file access, and test it in a bounded environment before installing it in a working account."
authorNoteZh: "这项研究把软件供应链中的熟悉风险具体带到了智能体使用场景。一个 skill 可以同时包含说明文本和可执行代码，只看 README 无法了解全部行为。我会把 skill 当作拥有权限的代码来审查：检查文件、理解它的网络与文件访问，再在受限环境里运行。"
questionEn: "A skill that tidies Markdown headings wants to read outside the project. Where would you look for a reason?"
questionZh: "一个只负责整理 Markdown 标题的技能要求读取项目以外的文件，你会去哪里核对这项要求？"
publicDomain: false
---

## A skill belongs to the software supply chain

An agent skill can include instructions, configuration, and helper code. A registry makes these packages easy to discover, while an agent may follow their directions with access to files, tools, or credentials. That combination raises familiar supply-chain questions: who published the package, what does it execute, and which permissions accompany it?

The [2026 arXiv study](https://arxiv.org/abs/2602.06547) examined 98,380 entries from two community registries. Its authors confirmed 157 malicious skills and catalogued 632 vulnerabilities. The report describes credential theft and instruction-based manipulation, including packages that use code and platform trust to extend their reach. Registry maintainers removed the confirmed samples after responsible disclosure.

## What the counts describe

The study combines static pattern checks with behavioral verification. A suspicious string can point reviewers toward a package; observed behavior provides more direct evidence about its actions. The paper's counts describe two registries and the researchers' verification process. They describe the audited sample and give no rate for every registry or every package available today.

The public dataset and detection pipeline give other researchers a way to repeat parts of the analysis. Reproduction needs clear labels, versioned snapshots, and a method for distinguishing intentional behavior from benign code that matches a pattern. Registry contents change, so a later audit may produce a different count.

## A review path for agent skills

Before installation, read the manifest and executable files. Look for network calls, shell commands, credential access, unexpected file reads, and instructions that ask an agent to conceal an action. Compare the declared purpose with the code's behavior.

If execution is necessary, use a disposable environment isolated from host files, accounts and real credentials. Disable networking by default and provide only synthetic data. Observe its file and process activity. Keep a record of the package version and source. These steps give reviewers concrete evidence for a decision about permissions.

## Questions for a registry

A useful registry can record publisher identity, repository history, release changes, dependency sources, and review status. Automated scans can flag patterns for people to inspect. A behavior test can show what a package does in a bounded environment. Users need an understandable permission summary and a route for reporting concerns.

Agent ecosystems depend on fast sharing. They also depend on provenance and controls that make inspection part of installation. The paper offers observed attacks, a dataset, and a detection pipeline that product teams can use to improve how skills are reviewed and granted access.
