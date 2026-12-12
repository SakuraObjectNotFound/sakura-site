---
title: "outlines 1.3.3 · jsonpath-ng 的依赖声明有变化"
description: "对照 outlines 1.3.2 与 1.3.3 的发行元数据，检查 jsonpath-ng 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-08-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-06", "source": "https://pypi.org/project/outlines/1.3.3/#files", "publisher": "outlines · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.3.2 到 1.3.3 的变化

先在部署用的锁文件里找到 `jsonpath-ng`，记下实际锁定的版本，再对照 1.3.2 和 1.3.3 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | jsonpath-ng 的声明 |
|---|---|
| 1.3.2 | 未限定版本 |
| 1.3.3 | 未列入直接依赖 |

## 对照发行文件

对照对象是 `outlines-1.3.2-py3-none-any.whl` 与 `outlines-1.3.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "outlines-1.3.2-py3-none-any.whl"
python inspect_ai_wheel.py "outlines-1.3.3-py3-none-any.whl"
```

[PyPI · 1.3.2 · 2026-07-20](https://pypi.org/project/outlines/1.3.2/#files) · [PyPI · 1.3.3 · 2026-08-06](https://pypi.org/project/outlines/1.3.3/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`outlines 1.3.3` 不再直接列出 `jsonpath-ng`。如果应用也在导入这个包，旧环境里一次成功的导入可能会掩盖缺失的声明。我会从干净环境安装一遍再检查。

## 思考

升级到 `outlines 1.3.3` 时，哪个包对 `jsonpath-ng` 的版本限制最严？升级后，解析器会选中哪个版本？
