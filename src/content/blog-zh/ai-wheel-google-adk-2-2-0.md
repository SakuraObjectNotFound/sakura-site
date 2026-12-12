---
title: "google-adk 2.2.0 · interactions_utils.build_interactions_request_log 增加显式参数 input_steps"
description: "对照 google-adk 的 1.34.3 和 2.2.0 两份 Python 发行文件，interactions_utils.build_interactions_request_log 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-04", "source": "https://pypi.org/project/google-adk/2.2.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.34.3 到 2.2.0 的变化

从 1.34.3 升到 2.2.0 时，先看 `google.adk.models.interactions_utils.build_interactions_request_log` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `input_steps`
- 旧版单有的形参 · `input_turns`
- 新增无默认值项 · `input_steps`
- 旧版单有的无默认值项 · `input_turns`

## 对照发行文件

对照对象是 `google_adk-1.34.3-py3-none-any.whl` 与 `google_adk-2.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "google_adk-1.34.3-py3-none-any.whl" "google.adk.models.interactions_utils.build_interactions_request_log"
python inspect_ai_wheel.py "google_adk-2.2.0-py3-none-any.whl" "google.adk.models.interactions_utils.build_interactions_request_log"
```

[PyPI · 1.34.3 · 2026-06-02](https://pypi.org/project/google-adk/1.34.3/#files) · [PyPI · 2.2.0 · 2026-06-04](https://pypi.org/project/google-adk/2.2.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.34.3 上跑通过的 `build_interactions_request_log` 调用。把原参数按 2.2.0 的签名绑定一次，查清 `input_steps` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`google.adk.models.interactions_utils.build_interactions_request_log` 在 2.2.0 要求提供 `input_steps`，而 1.34.3 里的 `input_turns` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `google.adk.models.interactions_utils.build_interactions_request_log` 的参数？从 1.34.3 升到 2.2.0 后，怎样用一次测试查明 `input_steps` 是否仍由这一层决定？
