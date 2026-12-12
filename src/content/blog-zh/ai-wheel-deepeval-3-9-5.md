---
title: "deepeval 3.9.5 · Prompt.create_polling_task 增加显式参数 branch"
description: "对照 deepeval 的 3.9.4 和 3.9.5 两份 Python 发行文件，Prompt.create_polling_task 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/deepeval/3.9.5/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.9.4 到 3.9.5 的变化

从 3.9.4 升到 3.9.5 时，先看 `deepeval.prompt.prompt.Prompt.create_polling_task` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `branch`
- 新增无默认值项 · `branch`

## 对照发行文件

对照对象是 `deepeval-3.9.4-py3-none-any.whl` 与 `deepeval-3.9.5-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "deepeval-3.9.4-py3-none-any.whl" "deepeval.prompt.prompt.Prompt.create_polling_task"
python inspect_ai_wheel.py "deepeval-3.9.5-py3-none-any.whl" "deepeval.prompt.prompt.Prompt.create_polling_task"
```

[PyPI · 3.9.4 · 2026-03-30](https://pypi.org/project/deepeval/3.9.4/#files) · [PyPI · 3.9.5 · 2026-03-31](https://pypi.org/project/deepeval/3.9.5/#files)

## 在项目里做一次回归测试

从测试里找一条在 3.9.4 上跑通过的 `create_polling_task` 调用。把原参数按 3.9.5 的签名绑定一次，查清 `branch` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在 `deepeval.prompt.prompt.Prompt.create_polling_task` 的测试里保留一次省略 `branch` 的调用。3.9.4 的签名没有要求提供它，3.9.5 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

你的调用方从哪里取得 `branch`？如果拿不到这个值，调用 `create_polling_task` 的流程应该在哪一步停下来？
