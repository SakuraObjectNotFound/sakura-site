---
title: "langchain-openai 1.1.9 · BaseChatOpenAI.get_num_tokens_from_messages 增加显式参数 allow_fetching_images"
description: "对照 langchain-openai 的 1.1.8 和 1.1.9 两份 Python 发行文件，BaseChatOpenAI.get_num_tokens_from_messages 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/langchain-openai/1.1.9/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.1.8 到 1.1.9 的变化

从 1.1.8 升到 1.1.9 时，先看 `langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `allow_fetching_images`

## 对照发行文件

对照对象是 `langchain_openai-1.1.8-py3-none-any.whl` 与 `langchain_openai-1.1.9-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langchain_openai-1.1.8-py3-none-any.whl" "langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages"
python inspect_ai_wheel.py "langchain_openai-1.1.9-py3-none-any.whl" "langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages"
```

[PyPI · 1.1.8 · 2026-02-09](https://pypi.org/project/langchain-openai/1.1.8/#files) · [PyPI · 1.1.9 · 2026-02-10](https://pypi.org/project/langchain-openai/1.1.9/#files)

## 在项目里做一次回归测试

保留一条在 1.1.8 下通过的 `get_num_tokens_from_messages` 调用，原样放到 1.1.9 里跑一遍。再按新签名给 `allow_fetching_images` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `allow_fetching_images` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.1.9 调用 `get_num_tokens_from_messages` 时，省略 `allow_fetching_images` 会取什么值？你准备拿哪一项结果和 1.1.8 对照？
