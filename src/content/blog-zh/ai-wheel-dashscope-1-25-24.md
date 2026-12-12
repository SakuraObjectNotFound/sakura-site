---
title: "dashscope 1.25.24 · Files.list 的新定义"
description: "逐项比对 dashscope 1.25.23 与 1.25.24 的 Python 源文件，本次记录定位到 Files.list。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-06-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-23", "source": "https://pypi.org/project/dashscope/1.25.24/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.25.23 到 1.25.24 的变化

在扫描到的源码中，`dashscope.cli.Files.list` 的定义出现于 1.25.24，另一份 wheel 中同一路径没有对应定义。

显式形参：`args`

其中没有默认值的形参为 `args`。

## 对照发行文件

对照对象是 `dashscope-1.25.23-py3-none-any.whl` 与 `dashscope-1.25.24-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "dashscope-1.25.23-py3-none-any.whl" "dashscope.cli.Files.list"
python inspect_ai_wheel.py "dashscope-1.25.24-py3-none-any.whl" "dashscope.cli.Files.list"
```

[PyPI · 1.25.23 · 2026-06-18](https://pypi.org/project/dashscope/1.25.23/#files) · [PyPI · 1.25.24 · 2026-06-23](https://pypi.org/project/dashscope/1.25.24/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `list`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会先查应用里谁引用了 `list`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

假如项目要同时支持 1.25.23 和 1.25.24，你会在哪一步检查 `list` 是否可用？
