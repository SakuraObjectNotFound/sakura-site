---
title: "together 2.2.0 · EvalsResource.list 移除显式参数 user_id"
description: "对照 together 的 2.1.1 和 2.2.0 两份 Python 发行文件，EvalsResource.list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/together/2.2.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.1.1 到 2.2.0 的变化

从 2.1.1 升到 2.2.0 时，先看 `together.resources.evals.EvalsResource.list` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `user_id`

## 对照发行文件

对照对象是 `together-2.1.1-py3-none-any.whl` 与 `together-2.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "together-2.1.1-py3-none-any.whl" "together.resources.evals.EvalsResource.list"
python inspect_ai_wheel.py "together-2.2.0-py3-none-any.whl" "together.resources.evals.EvalsResource.list"
```

[PyPI · 2.1.1 · 2026-02-12](https://pypi.org/project/together/2.1.1/#files) · [PyPI · 2.2.0 · 2026-02-19](https://pypi.org/project/together/2.2.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `user_id`，挑一个具体的值，沿着封装层追到 `list`。在 2.1.1 和 2.2.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

升级到 `together 2.2.0` 时，我会先在配置字典里找 `user_id`。`together.resources.evals.EvalsResource.list` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

在 2.2.0 里重放一次 `list` 调用，参数 `user_id` 最终去了哪里？把外层封装也一起查一遍。
