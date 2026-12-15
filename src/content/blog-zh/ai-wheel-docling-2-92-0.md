---
title: "docling 2.92.0 · torch 的依赖声明有变化"
description: "两张配料表摊开，找出那味变了的料。docling 2.91.0 → 2.92.0，torch 的声明从「<3.0.0,>=2.2.2」变为「未列入直接依赖」。"
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/docling/2.92.0/#files", "publisher": "docling · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.91.0 到 2.92.0 的变化

先在部署用的锁文件里找到 `torch`，记下实际锁定的版本，再对照 2.91.0 和 2.92.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | torch 的声明 |
|---|---|
| 2.91.0 | `<3.0.0,>=2.2.2` |
| 2.92.0 | 未列入直接依赖 |

## 对照发行文件

对照对象是 `docling-2.91.0-py3-none-any.whl` 与 `docling-2.92.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "docling-2.91.0-py3-none-any.whl"
python inspect_ai_wheel.py "docling-2.92.0-py3-none-any.whl"
```

[PyPI · 2.91.0 · 2026-04-23](https://pypi.org/project/docling/2.91.0/#files) · [PyPI · 2.92.0 · 2026-04-29](https://pypi.org/project/docling/2.92.0/#files)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`docling 2.92.0` 不再直接列出 `torch`。如果应用也在导入这个包，旧环境里一次成功的导入可能会掩盖缺失的声明。我会从干净环境安装一遍再检查。

## 思考

升级到 `docling 2.92.0` 时，哪个包对 `torch` 的版本限制最严？升级后，解析器会选中哪个版本？
