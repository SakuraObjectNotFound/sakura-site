---
title: "trl 1.0.0 · VLLMClient.chat 移除显式参数 truncate_prompt_tokens"
description: "对照 trl 的 0.29.1 和 1.0.0 两份 Python 发行文件，VLLMClient.chat 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-30", "source": "https://pypi.org/project/trl/1.0.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.29.1 到 1.0.0 的变化

从 0.29.1 升到 1.0.0 时，先看 `trl.generation.vllm_client.VLLMClient.chat` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `truncate_prompt_tokens`

## 对照发行文件

对照对象是 `trl-0.29.1-py3-none-any.whl` 与 `trl-1.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "trl-0.29.1-py3-none-any.whl" "trl.generation.vllm_client.VLLMClient.chat"
python inspect_ai_wheel.py "trl-1.0.0-py3-none-any.whl" "trl.generation.vllm_client.VLLMClient.chat"
```

[PyPI · 0.29.1 · 2026-03-20](https://pypi.org/project/trl/0.29.1/#files) · [PyPI · 1.0.0 · 2026-03-30](https://pypi.org/project/trl/1.0.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `truncate_prompt_tokens`，挑一个具体的值，沿着封装层追到 `chat`。在 0.29.1 和 1.0.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `truncate_prompt_tokens` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 1.0.0 里重放一次 `chat` 调用，参数 `truncate_prompt_tokens` 最终去了哪里？把外层封装也一起查一遍。
