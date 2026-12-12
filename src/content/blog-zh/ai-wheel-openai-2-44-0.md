---
title: "openai 2.44.0 · BedrockOpenAI.copy 增加显式参数 provider"
description: "对照 openai 的 2.43.0 和 2.44.0 两份 Python 发行文件，BedrockOpenAI.copy 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-24", "source": "https://pypi.org/project/openai/2.44.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.43.0 到 2.44.0 的变化

从 2.43.0 升到 2.44.0 时，先看 `openai.lib.bedrock.BedrockOpenAI.copy` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `provider`, `aws_profile`, `aws_access_key_id`, `aws_secret_access_key`, `aws_session_token`, `aws_credentials_provider`

## 对照发行文件

对照对象是 `openai-2.43.0-py3-none-any.whl` 与 `openai-2.44.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openai-2.43.0-py3-none-any.whl" "openai.lib.bedrock.BedrockOpenAI.copy"
python inspect_ai_wheel.py "openai-2.44.0-py3-none-any.whl" "openai.lib.bedrock.BedrockOpenAI.copy"
```

[PyPI · 2.43.0 · 2026-06-17](https://pypi.org/project/openai/2.43.0/#files) · [PyPI · 2.44.0 · 2026-06-24](https://pypi.org/project/openai/2.44.0/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`openai.lib.bedrock.BedrockOpenAI.copy` 在 2.44.0 新增了 `provider`，并给它留了默认值。我的第一条测试会沿用 2.43.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `openai.lib.bedrock.BedrockOpenAI.copy` 的参数？从 2.43.0 升到 2.44.0 后，怎样用一次测试查明 `provider` 是否仍由这一层决定？
