---
title: "llama-index-llms-google-genai 0.11.2 · utils.chat_message_to_gemini 增加显式参数 tool_id_to_name"
description: "对照 llama-index-llms-google-genai 的 0.11.1 和 0.11.2 两份 Python 发行文件，utils.chat_message_to_gemini 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-11", "source": "https://pypi.org/project/llama-index-llms-google-genai/0.11.2/#files", "publisher": "llama-index-llms-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.11.1 到 0.11.2 的变化

从 0.11.1 升到 0.11.2 时，先看 `llama_index.llms.google_genai.utils.chat_message_to_gemini` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `tool_id_to_name`

## 对照发行文件

对照对象是 `llama_index_llms_google_genai-0.11.1-py3-none-any.whl` 与 `llama_index_llms_google_genai-0.11.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.11.1-py3-none-any.whl" "llama_index.llms.google_genai.utils.chat_message_to_gemini"
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.11.2-py3-none-any.whl" "llama_index.llms.google_genai.utils.chat_message_to_gemini"
```

[PyPI · 0.11.1 · 2026-09-03](https://pypi.org/project/llama-index-llms-google-genai/0.11.1/#files) · [PyPI · 0.11.2 · 2026-09-11](https://pypi.org/project/llama-index-llms-google-genai/0.11.2/#files)

## 在项目里做一次回归测试

保留一条在 0.11.1 下通过的 `chat_message_to_gemini` 调用，原样放到 0.11.2 里跑一遍。再按新签名给 `tool_id_to_name` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`llama_index.llms.google_genai.utils.chat_message_to_gemini` 在 0.11.2 新增了 `tool_id_to_name`，并给它留了默认值。我的第一条测试会沿用 0.11.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.11.2 调用 `chat_message_to_gemini` 时，省略 `tool_id_to_name` 会取什么值？你准备拿哪一项结果和 0.11.1 对照？
