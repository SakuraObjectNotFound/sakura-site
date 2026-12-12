---
title: "google-genai 1.69.0 · google-auth 的依赖声明有变化"
description: "对照 google-genai 1.68.0 与 1.69.0 的发行元数据，检查 google-auth 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-03-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-28", "source": "https://pypi.org/project/google-genai/1.69.0/#files", "publisher": "google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.68.0 到 1.69.0 的变化

先在部署用的锁文件里找到 `google-auth`，记下实际锁定的版本，再对照 1.68.0 和 1.69.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | google-auth 的声明 |
|---|---|
| 1.68.0 | `<3.0.0,>=2.47.0` |
| 1.69.0 | `<3.0.0,>=2.48.1` |

## 对照发行文件

对照对象是 `google_genai-1.68.0-py3-none-any.whl` 与 `google_genai-1.69.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "google_genai-1.68.0-py3-none-any.whl"
python inspect_ai_wheel.py "google_genai-1.69.0-py3-none-any.whl"
```

[PyPI · 1.68.0 · 2026-03-18](https://pypi.org/project/google-genai/1.68.0/#files) · [PyPI · 1.69.0 · 2026-03-28](https://pypi.org/project/google-genai/1.69.0/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会把项目锁文件里的 google-auth 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

在你的项目里，哪个包对 `google-auth` 的版本限制最严？升级后，解析器会选中哪个版本？
