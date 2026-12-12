---
title: "pymupdf4llm 2.0 · psutil 的依赖声明有变化"
description: "对照 pymupdf4llm 1.28.2 与 2.0 的发行元数据，检查 psutil 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-10-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-19", "source": "https://pypi.org/project/pymupdf4llm/2.0/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.28.2 到 2.0 的变化

先在部署用的锁文件里找到 `psutil`，记下实际锁定的版本，再对照 1.28.2 和 2.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | psutil 的声明 |
|---|---|
| 1.28.2 | 未限定版本 |
| 2.0 | 未列入直接依赖 |

## 对照发行文件

对照对象是 `pymupdf4llm-1.28.2-py3-none-any.whl` 与 `pymupdf4llm-2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pymupdf4llm-1.28.2-py3-none-any.whl"
python inspect_ai_wheel.py "pymupdf4llm-2.0-py3-none-any.whl"
```

[PyPI · 1.28.2 · 2026-08-06](https://pypi.org/project/pymupdf4llm/1.28.2/#files) · [PyPI · 2.0 · 2026-10-19](https://pypi.org/project/pymupdf4llm/2.0/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`pymupdf4llm 2.0` 不再直接列出 `psutil`。如果应用也在导入这个包，旧环境里一次成功的导入可能会掩盖缺失的声明。我会从干净环境安装一遍再检查。

## 思考

升级到 `pymupdf4llm 2.0` 时，哪个包对 `psutil` 的版本限制最严？升级后，解析器会选中哪个版本？
