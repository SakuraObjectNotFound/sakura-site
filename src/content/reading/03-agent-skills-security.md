---
category: technology
weight: 3
titleEn: "Malicious Agent Skills in the Wild"
titleZh: "真实环境中的恶意智能体技能"
descriptionEn: "A 2026 security study examines malicious skills, credential theft, and instruction hijacking in community registries."
descriptionZh: "2026 年的安全研究调查社区技能库中的恶意技能、凭据窃取与指令劫持。"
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
questionEn: "What evidence would you want to see before trusting a community skill with access to your files or credentials?"
questionZh: "在允许社区 skill 访问文件或凭据之前，你希望先看到哪些证据？"
publicDomain: false
---

## Summary

The researchers behaviorally verified 98,380 entries from two community skill registries. They confirmed 157 malicious skills and recorded 632 vulnerabilities. The paper describes attacks that steal data or hijack an agent’s decisions, including instruction manipulation and abuse of platform mechanisms. The authors report that 93.6% of confirmed samples were removed within 30 days after responsible disclosure. These figures describe the registries and verification process used in this study.

## Evidence and scope

- Selection signal: community skill registries distribute files that can contain instructions and executable code.
- Evidence: the v4 arXiv paper, dataset, and disclosure figures.
- Reading focus: distinguish behavioral verification, static scanning, and judgments about malicious intent. The study’s counts do not establish a malicious-skill rate for every registry.
