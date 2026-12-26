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
authorNoteEn: "A heading formatter wants access to the parent folder. Perhaps the house style guide lives there, I think. How considerate of me to write the permission request on the tool’s behalf. I’d like a filename first. Maybe I can hand it just that file."
authorNoteZh: "一个帮忙排标题的工具要翻上级目录，我先替它想了个理由，兴许那儿有份全站的写作规范。想得可真周到，连申请权限的人该交代的话我都给说了。还是让它先报出文件名来，看看只递过去这一份够不够。"
questionEn: "The style guide really is outside the project, but the tool can only request the entire directory. With a publication deadline today, would you grant it access?"
questionZh: "团队规范确实在项目外，工具却只能申请整个目录的读取权限。今天赶着发稿，你肯为它开这个口子吗？"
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
