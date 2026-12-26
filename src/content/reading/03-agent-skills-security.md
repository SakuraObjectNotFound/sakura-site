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
authorNoteEn: "A heading formatter wants to read the parent folder and I’m already making excuses for it. Perhaps the house style guide lives there. How thoughtful of me. It hasn’t named a single file and I’ve written its permission request for it."
authorNoteZh: "一个排标题的工具要翻上级目录，我居然先替它想好了理由，兴许那儿有份全站规范。想得可真周到。它连文件名还没报，我已经替它把申请写完了。"
questionEn: "The guide really is in the parent folder, right beside other people’s unpublished drafts. The tool can only request a whole directory. With a deadline today, how could you let it see just the two approved files? If you couldn’t, would you use it?"
questionZh: "规范确实放在上级目录，旁边还有别人的未发稿。工具只能申请整目录读取。今天要交稿，怎样让它只碰到获准使用的那两份文件？办不到的话，这回还用它吗？"
publicDomain: false
---
## Why would a heading formatter need the parent folder?

You’re considering a skill to tidy the second-level headings in a draft. One draft and a style guide ought to do. Then it asks to read the whole directory above the project. What would that let it do?

A skill can include instructions, configuration files and helper programs. The editor clicks “Tidy headings.” The agent may follow a whole series of instructions in the package. Its permissions determine which files and tools are within reach.

## What the counts describe

The [2026 arXiv study](https://arxiv.org/abs/2602.06547) examined 98,380 entries in two community registries. The authors confirmed 157 malicious skills and recorded 632 vulnerabilities. Say the units out loud. One count is of skills, the other of vulnerabilities. Dividing 632 by the number of entries won’t tell you what proportion of the skills were malicious.

The researchers screened for static clues and checked behaviour. They documented credential theft and manipulation of instructions, among other findings. Registry maintainers removed confirmed samples after responsible disclosure. That snapshot of two registries can’t tell you the odds of trouble in another registry today.

## A review path for agent skills

Back to our imaginary formatter. Before installing it, read the manifest and the bundled code. Which guide does it need? Does it open other files, run commands or send anything out? Match each action to the work of formatting headings. If the request for the whole directory is still unexplained, leave it unapproved.

If a test is necessary, put a dummy draft and guide in an isolated temporary environment. Keep host files, accounts and real credentials out, with networking off by default. Check the files accessed and processes started as well as the edits. Correct headings tell you only that it formatted this draft correctly.

## Questions for a registry

Keep the source and version you tried. At the next update check for changes in publisher, dependencies and permissions. Which version does the review cover? Could you still identify the package you checked yesterday?
