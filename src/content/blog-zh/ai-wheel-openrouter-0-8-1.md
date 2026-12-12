---
title: "openrouter 0.8.1 · Credits.create_coinbase_charge 移除显式参数 security"
description: "对照 openrouter 的 0.8.0 和 0.8.1 两份 Python 发行文件，Credits.create_coinbase_charge 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://pypi.org/project/openrouter/0.8.1/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
---

## 发行包里改了什么

在 `openrouter.credits.Credits.create_coinbase_charge` 的定义位置，可以看到这些差异。

- 旧版单有的形参 · `security`, `amount`, `sender`, `chain_id`
- 旧版单有的无默认值项 · `security`, `amount`, `sender`, `chain_id`

## 如何复核

对照对象是 `openrouter-0.8.0-py3-none-any.whl` 与 `openrouter-0.8.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "openrouter-0.8.0-py3-none-any.whl" "openrouter.credits.Credits.create_coinbase_charge"
python inspect_ai_wheel.py "openrouter-0.8.1-py3-none-any.whl" "openrouter.credits.Credits.create_coinbase_charge"
```

[PyPI · 0.8.0 · 2026-03-27](https://pypi.org/project/openrouter/0.8.0/#files) · [PyPI · 0.8.1 · 2026-04-02](https://pypi.org/project/openrouter/0.8.1/#files)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `security` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

要把 Credits.create_coinbase_charge 的这次变化放进发布验收，你会选哪份现有环境记录或最小输入作对照？
