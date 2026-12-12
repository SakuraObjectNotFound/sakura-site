---
title: "semantic-kernel 1.45.0 · CopilotStudioAgent.create_client 移除显式参数 client_secret"
description: "对照 semantic-kernel 的 1.44.1 和 1.45.0 两份 Python 发行文件，CopilotStudioAgent.create_client 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-06", "source": "https://pypi.org/project/semantic-kernel/1.45.0/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.44.1 到 1.45.0 的变化

从 1.44.1 升到 1.45.0 时，先看 `semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `client_secret`, `client_certificate`

## 对照发行文件

对照对象是 `semantic_kernel-1.44.1-py3-none-any.whl` 与 `semantic_kernel-1.45.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "semantic_kernel-1.44.1-py3-none-any.whl" "semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client"
python inspect_ai_wheel.py "semantic_kernel-1.45.0-py3-none-any.whl" "semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client"
```

[PyPI · 1.44.1 · 2026-08-06](https://pypi.org/project/semantic-kernel/1.44.1/#files) · [PyPI · 1.45.0 · 2026-10-06](https://pypi.org/project/semantic-kernel/1.45.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `client_secret`，挑一个具体的值，沿着封装层追到 `create_client`。在 1.44.1 和 1.45.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

升级到 `semantic-kernel 1.45.0` 时，我会先在配置字典里找 `client_secret`。`semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client` 的参数？从 1.44.1 升到 1.45.0 后，怎样用一次测试查明 `client_secret` 是否仍由这一层决定？
