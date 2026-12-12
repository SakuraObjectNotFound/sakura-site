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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "openai-2.43.0-py3-none-any.whl" "openai.lib.bedrock.BedrockOpenAI.copy"
python inspect_ai_wheel.py "openai-2.44.0-py3-none-any.whl" "openai.lib.bedrock.BedrockOpenAI.copy"
```

[PyPI · 2.43.0 · 2026-06-17](https://pypi.org/project/openai/2.43.0/#files) · [PyPI · 2.44.0 · 2026-06-24](https://pypi.org/project/openai/2.44.0/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `provider` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2.44.0 调用 `copy` 时，省略 `provider` 会取什么值？你准备拿哪一项结果和 2.43.0 对照？
