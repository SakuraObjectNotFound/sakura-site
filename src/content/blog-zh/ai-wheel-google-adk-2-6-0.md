---
title: "google-adk 2.6.0 · interactions_utils.convert_interaction_event_to_llm_response 增加显式参数 state"
description: "对照 google-adk 的 1.36.2 和 2.6.0 两份 Python 发行文件，interactions_utils.convert_interaction_event_to_llm_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/google-adk/2.6.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.36.2 到 2.6.0 的变化

从 1.36.2 升到 2.6.0 时，先看 `google.adk.models.interactions_utils.convert_interaction_event_to_llm_response` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `state`
- 旧版单有的形参 · `aggregated_parts`
- 新增无默认值项 · `state`
- 旧版单有的无默认值项 · `aggregated_parts`

## 对照发行文件

对照对象是 `google_adk-1.36.2-py3-none-any.whl` 与 `google_adk-2.6.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "google_adk-1.36.2-py3-none-any.whl" "google.adk.models.interactions_utils.convert_interaction_event_to_llm_response"
python inspect_ai_wheel.py "google_adk-2.6.0-py3-none-any.whl" "google.adk.models.interactions_utils.convert_interaction_event_to_llm_response"
```

[PyPI · 1.36.2 · 2026-07-21](https://pypi.org/project/google-adk/1.36.2/#files) · [PyPI · 2.6.0 · 2026-07-30](https://pypi.org/project/google-adk/2.6.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.36.2 上跑通过的 `convert_interaction_event_to_llm_response` 调用。把原参数按 2.6.0 的签名绑定一次，查清 `state` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会在记录里单列 `state` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `state`？如果拿不到这个值，调用 `convert_interaction_event_to_llm_response` 的流程应该在哪一步停下来？
