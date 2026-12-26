---
title: "从一份 Skill 到一次工具调用，谁来检查参数"
description: "用一张缺少仓库编号的查询单，区分任务说明、工具契约和必填字段。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Glossary", "AI"]
draft: false
ai: {"kind": "glossary"}
---

给助手一份查库存说明，要求先问清仓库。工具只接受商品和仓库两个编号。用“帮我看 P7 还有多少”试一次，再补一句“查东仓”。对照工具是否被调用、实际收到哪些字段、缺参数时谁给出了提示。

## 把四种输入送到同一张检查表

假设东仓唯一编号为 E1，西仓为 W1。工具接受非空商品编号，仓库必须在这个枚举中。下面的判断可以先在纸上做完，再接入真实工具。

| 用户提供的信息 | 下一步 | 成功查询次数 |
| --- | --- | --- |
| P7 | 追问仓库 | 0 |
| P7 和空白仓库 | 提示补全 | 0 |
| P7，北仓 | 说明可选范围 | 0 |
| P7，东仓 | 用 P7 和 E1 查询 | 1 |

再添一个网点，编号 E2，显示名称也叫“东仓”，把它列入工具允许的编号。原来能查的第四行，现在得先问是哪家店。同样一条请求，要分别查仓库编号有没有填、是不是允许的编号、这个人能不能查这家店。

<span id="case-ai-glossary-agent-skill"></span>

## Agent Skill 里应该放什么

Agent Skill 是可复用的任务说明包，核心是说明什么时候用、怎样做的 SKILL.md 文件。需要时可以附上脚本和样例。

给查库存的 Skill 写两句。“顾客要查某件货还有多少时，问清商品和仓库。仓库重名，先问网点。”试试“东仓的 P7 还有几件”和“库存是什么意思”。前一句需要走查询流程，后一句解释术语就够了。

[Anthropic · Agent Skills · 2025-10-16](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)

<span id="case-ai-glossary-tool-schema"></span>

## MCP 工具声明里有哪些信息

MCP 让助手能读到服务端提供的工具说明。拿查库存来说，说明里写明两个输入的名字、类型和必填要求，请求里才会出现 P7、E1，而库存还剩几件，要等仓库回信。

给展览馆写一个查开放时间的工具。名称用 lookup_hours，输入要求一个日期字符串。调用者提交 2026-01-08，服务再返回当日的时段。演练时把工具声明、实际请求和真实返回值分三行写下来。声明能帮助填写请求，某天是否闭馆仍由服务记录决定。

[MCP · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

<span id="case-ai-glossary-schema-required"></span>

## 结构化输出里的必填字段

JSON Schema 的 required 列出对象必须带哪些属性。属性的值允许写什么，另由它的类型和其他约束决定。

假设每条记录都必须带 `owner`，取值允许字符串或 `null`。原文“已经排期，待指派”对应 `{"owner":null}`。空对象 `{}` 缺少字段。`{"owner":""}` 虽然符合这里的字符串约束，却没按约定表达“待指派”。再试一个虚构的人名，核对原文才能发现错误。这四份结果都能解析为 JSON，后面还要分别检查字段约束和内容依据。

[OpenAI · 2024-08-06](https://openai.com/index/introducing-structured-outputs-in-the-api/)

## 读后有感

“东仓。”问到这儿，我大概已经在敲回车了。哪知道还有一句没问，哪家店的东仓？不妨让发请求的和接请求的背对背，各写下一个仓库编号。纸条一翻面，就知道刚才省的那句话值不值。

## 思考

每次都要交一条带 `owner` 的完整记录。上回派给小林，这回撤回，暂时没人接手。新记录里的 `owner` 怎么填？下游如果只覆盖收到的字段，漏掉这一项会把谁留在名单上？
