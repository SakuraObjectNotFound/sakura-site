---
title: "zai-sdk 0.2.1 · Transcriptions.create 增加显式参数 file_base64"
description: "对照 zai-sdk 的 0.2.0 和 0.2.1 两份 Python 发行文件，Transcriptions.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-12", "source": "https://pypi.org/project/zai-sdk/0.2.1/#files", "publisher": "zai-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.2.0 到 0.2.1 的变化

从 0.2.0 升到 0.2.1 时，先看 `zai.api_resource.audio.transcriptions.Transcriptions.create` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `file_base64`, `prompt`, `hotwords`
- 旧版单有的形参 · `temperature`

## 对照发行文件

对照对象是 `zai_sdk-0.2.0-py3-none-any.whl` 与 `zai_sdk-0.2.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "zai_sdk-0.2.0-py3-none-any.whl" "zai.api_resource.audio.transcriptions.Transcriptions.create"
python inspect_ai_wheel.py "zai_sdk-0.2.1-py3-none-any.whl" "zai.api_resource.audio.transcriptions.Transcriptions.create"
```

[PyPI · 0.2.0 · 2025-12-22](https://pypi.org/project/zai-sdk/0.2.0/#files) · [PyPI · 0.2.1 · 2026-01-12](https://pypi.org/project/zai-sdk/0.2.1/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `temperature`，挑一个具体的值，沿着封装层追到 `create`。在 0.2.0 和 0.2.1 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

升级到 `zai-sdk 0.2.1` 时，我会先在配置字典里找 `temperature`。`zai.api_resource.audio.transcriptions.Transcriptions.create` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `zai.api_resource.audio.transcriptions.Transcriptions.create` 的参数？从 0.2.0 升到 0.2.1 后，怎样用一次测试查明 `temperature` 是否仍由这一层决定？
