---
title: "haystack-ai 3.5.0 · LLM.run 移除显式参数 system_prompt"
description: "对照 haystack-ai 的 2.31.1 和 3.5.0 两份 Python 发行文件，LLM.run 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-10", "source": "https://pypi.org/project/haystack-ai/3.5.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.31.1 到 3.5.0 的变化

从 2.31.1 升到 3.5.0 时，先看 `haystack.components.generators.chat.llm.LLM.run` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `system_prompt`, `user_prompt`

## 对照发行文件

对照对象是 `haystack_ai-2.31.1-py3-none-any.whl` 与 `haystack_ai-3.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "haystack_ai-2.31.1-py3-none-any.whl" "haystack.components.generators.chat.llm.LLM.run"
python inspect_ai_wheel.py "haystack_ai-3.5.0-py3-none-any.whl" "haystack.components.generators.chat.llm.LLM.run"
```

[PyPI · 2.31.1 · 2026-11-03](https://pypi.org/project/haystack-ai/2.31.1/#files) · [PyPI · 3.5.0 · 2026-11-10](https://pypi.org/project/haystack-ai/3.5.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `system_prompt`，挑一个具体的值，沿着封装层追到 `run`。在 2.31.1 和 3.5.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

升级到 `haystack-ai 3.5.0` 时，我会先在配置字典里找 `system_prompt`。`haystack.components.generators.chat.llm.LLM.run` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `haystack.components.generators.chat.llm.LLM.run` 的参数？从 2.31.1 升到 3.5.0 后，怎样用一次测试查明 `system_prompt` 是否仍由这一层决定？
