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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.11.1-py3-none-any.whl" "llama_index.llms.google_genai.utils.chat_message_to_gemini"
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.11.2-py3-none-any.whl" "llama_index.llms.google_genai.utils.chat_message_to_gemini"
```

[PyPI · 0.11.1 · 2026-09-03](https://pypi.org/project/llama-index-llms-google-genai/0.11.1/#files) · [PyPI · 0.11.2 · 2026-09-11](https://pypi.org/project/llama-index-llms-google-genai/0.11.2/#files)

## 在项目里做一次回归测试

保留一条在 0.11.1 下通过的 `chat_message_to_gemini` 调用，原样放到 0.11.2 里跑一遍。再按新签名给 `tool_id_to_name` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `tool_id_to_name` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.11.2 调用 `chat_message_to_gemini` 时，省略 `tool_id_to_name` 会取什么值？你准备拿哪一项结果和 0.11.1 对照？
