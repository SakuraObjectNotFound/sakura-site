---
title: "langsmith 0.15.1 · Client.evaluate 增加显式参数 upload_runs"
description: "对照 langsmith 的 0.15.0 和 0.15.1 两份 Python 发行文件，Client.evaluate 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/langsmith/0.15.1/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.15.0 到 0.15.1 的变化

从 0.15.0 升到 0.15.1 时，先看 `langsmith.client.Client.evaluate` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `upload_runs`
- 旧版单有的形参 · `upload_results`

## 对照发行文件

对照对象是 `langsmith-0.15.0-py3-none-any.whl` 与 `langsmith-0.15.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langsmith-0.15.0-py3-none-any.whl" "langsmith.client.Client.evaluate"
python inspect_ai_wheel.py "langsmith-0.15.1-py3-none-any.whl" "langsmith.client.Client.evaluate"
```

[PyPI · 0.15.0 · 2026-11-17](https://pypi.org/project/langsmith/0.15.0/#files) · [PyPI · 0.15.1 · 2026-11-20](https://pypi.org/project/langsmith/0.15.1/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `upload_results`，挑一个具体的值，沿着封装层追到 `evaluate`。在 0.15.0 和 0.15.1 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

升级到 `langsmith 0.15.1` 时，我会先在配置字典里找 `upload_results`。`langsmith.client.Client.evaluate` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `langsmith.client.Client.evaluate` 的参数？从 0.15.0 升到 0.15.1 后，怎样用一次测试查明 `upload_results` 是否仍由这一层决定？
