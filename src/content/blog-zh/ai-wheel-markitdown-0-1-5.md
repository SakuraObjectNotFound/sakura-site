---
title: "markitdown 0.1.5 · onnxruntime 的依赖声明有变化"
description: "装好的环境像张合影，直接依赖只是前排。markitdown 0.1.4 → 0.1.5，onnxruntime 的声明从「<=1.20.1 if sys_platform == \"win32\"」变为「未列入直接依赖」。"
pubDate: 2026-02-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-20", "source": "https://pypi.org/project/markitdown/0.1.5/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.4 到 0.1.5 的变化

先在部署用的锁文件里找到 `onnxruntime`，记下实际锁定的版本，再对照 0.1.4 和 0.1.5 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | onnxruntime 的声明 |
|---|---|
| 0.1.4 | `<=1.20.1 if sys_platform == "win32"` |
| 0.1.5 | 未列入直接依赖 |

## 对照发行文件

对照对象是 `markitdown-0.1.4-py3-none-any.whl` 与 `markitdown-0.1.5-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "markitdown-0.1.4-py3-none-any.whl"
python inspect_ai_wheel.py "markitdown-0.1.5-py3-none-any.whl"
```

[PyPI · 0.1.4 · 2025-12-01](https://pypi.org/project/markitdown/0.1.4/#files) · [PyPI · 0.1.5 · 2026-02-20](https://pypi.org/project/markitdown/0.1.5/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`markitdown 0.1.5` 不再直接列出 `onnxruntime`。如果应用也在导入这个包，旧环境里一次成功的导入可能会掩盖缺失的声明。我会从干净环境安装一遍再检查。

## 思考

升级到 `markitdown 0.1.5` 时，哪个包对 `onnxruntime` 的版本限制最严？升级后，解析器会选中哪个版本？
