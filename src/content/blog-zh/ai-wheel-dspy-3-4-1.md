---
title: "dspy 3.4.1 · TwoStepAdapter.format_user_message_content 增加显式参数 main_request"
description: "对照 dspy 的 3.4.0 和 3.4.1 两份 Python 发行文件，TwoStepAdapter.format_user_message_content 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-12", "source": "https://pypi.org/project/dspy/3.4.1/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.4.0 到 3.4.1 的变化

从 3.4.0 升到 3.4.1 时，先看 `dspy.adapters.two_step_adapter.TwoStepAdapter.format_user_message_content` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `main_request`

## 对照发行文件

对照对象是 `dspy-3.4.0-py3-none-any.whl` 与 `dspy-3.4.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "dspy-3.4.0-py3-none-any.whl" "dspy.adapters.two_step_adapter.TwoStepAdapter.format_user_message_content"
python inspect_ai_wheel.py "dspy-3.4.1-py3-none-any.whl" "dspy.adapters.two_step_adapter.TwoStepAdapter.format_user_message_content"
```

[PyPI · 3.4.0 · 2026-09-25](https://pypi.org/project/dspy/3.4.0/#files) · [PyPI · 3.4.1 · 2026-10-12](https://pypi.org/project/dspy/3.4.1/#files)

## 在项目里做一次回归测试

保留一条在 3.4.0 下通过的 `format_user_message_content` 调用，原样放到 3.4.1 里跑一遍。再按新签名给 `main_request` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`dspy.adapters.two_step_adapter.TwoStepAdapter.format_user_message_content` 在 3.4.1 新增了 `main_request`，并给它留了默认值。我的第一条测试会沿用 3.4.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 3.4.1 调用 `format_user_message_content` 时，省略 `main_request` 会取什么值？你准备拿哪一项结果和 3.4.0 对照？
