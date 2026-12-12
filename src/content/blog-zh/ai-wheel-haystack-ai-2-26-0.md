---
title: "haystack-ai 2.26.0 · Agent.run 允许省略 messages"
description: "对照 haystack-ai 的 2.25.2 和 2.26.0 两份 Python 发行文件，Agent.run 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://pypi.org/project/haystack-ai/2.26.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.25.2 到 2.26.0 的变化

从 2.25.2 升到 2.26.0 时，先看 `haystack.components.agents.agent.Agent.run` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的无默认值项 · `messages`

## 对照发行文件

对照对象是 `haystack_ai-2.25.2-py3-none-any.whl` 与 `haystack_ai-2.26.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "haystack_ai-2.25.2-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
python inspect_ai_wheel.py "haystack_ai-2.26.0-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
```

[PyPI · 2.25.2 · 2026-03-05](https://pypi.org/project/haystack-ai/2.25.2/#files) · [PyPI · 2.26.0 · 2026-03-18](https://pypi.org/project/haystack-ai/2.26.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `run`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `messages` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2.26.0 调用 `run` 时，省略 `messages` 会取什么值？你准备拿哪一项结果和 2.25.2 对照？
