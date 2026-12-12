---
title: "semantic-kernel 1.45.0 · CopilotStudioAgent.create_client 移除显式参数 client_secret"
description: "对照 semantic-kernel 的 1.44.1 和 1.45.0 两份 Python 发行文件，CopilotStudioAgent.create_client 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-06", "source": "https://pypi.org/project/semantic-kernel/1.45.0/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在 `semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client` 的定义位置，可以看到这些差异。

- 旧版单有的形参 · `client_secret`, `client_certificate`

## 如何复核

对照对象是 `semantic_kernel-1.44.1-py3-none-any.whl` 与 `semantic_kernel-1.45.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "semantic_kernel-1.44.1-py3-none-any.whl" "semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client"
python inspect_ai_wheel.py "semantic_kernel-1.45.0-py3-none-any.whl" "semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client"
```

[PyPI · 1.44.1 · 2026-08-06](https://pypi.org/project/semantic-kernel/1.44.1/#files) · [PyPI · 1.45.0 · 2026-10-06](https://pypi.org/project/semantic-kernel/1.45.0/#files)

## 留给应用的一项回归练习

准备一个本地演示任务，分别保留输入、一次中间交付和完成状态；重新运行时比较三个检查点。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `client_secret` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

如果任务只完成前半段，哪个检查点足以确定可从哪里恢复？
