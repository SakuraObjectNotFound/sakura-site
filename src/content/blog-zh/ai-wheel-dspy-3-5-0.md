---
title: "dspy 3.5.0 · execution.prepare 增加显式参数 options"
description: "对照 dspy 的 3.4.1 和 3.5.0 两份 Python 发行文件，execution.prepare 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-10", "source": "https://pypi.org/project/dspy/3.5.0/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.4.1 到 3.5.0 的变化

从 3.4.1 升到 3.5.0 时，先看 `dspy.clients.execution.prepare` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `options`, `cache`, `rollout_id`
- 旧版单有的形参 · `messages`, `kwargs`, `direct`
- 新增无默认值项 · `options`
- 旧版单有的无默认值项 · `messages`, `kwargs`

## 对照发行文件

对照对象是 `dspy-3.4.1-py3-none-any.whl` 与 `dspy-3.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "dspy-3.4.1-py3-none-any.whl" "dspy.clients.execution.prepare"
python inspect_ai_wheel.py "dspy-3.5.0-py3-none-any.whl" "dspy.clients.execution.prepare"
```

[PyPI · 3.4.1 · 2026-10-12](https://pypi.org/project/dspy/3.4.1/#files) · [PyPI · 3.5.0 · 2026-11-10](https://pypi.org/project/dspy/3.5.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 3.4.1 上跑通过的 `prepare` 调用。把原参数按 3.5.0 的签名绑定一次，查清 `options` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `options` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `options`？如果拿不到这个值，调用 `prepare` 的流程应该在哪一步停下来？
