---
title: "deepeval 4.1.5 · api.capture_login_event 的新定义"
description: "逐项比对 deepeval 4.1.4 与 4.1.5 的 Python 源文件，本次记录定位到 api.capture_login_event。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/deepeval/4.1.5/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.1.4 到 4.1.5 的变化

在扫描到的源码中，`deepeval.telemetry.api.capture_login_event` 的定义出现于 4.1.5，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 对照发行文件

对照对象是 `deepeval-4.1.4-py3-none-any.whl` 与 `deepeval-4.1.5-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "deepeval-4.1.4-py3-none-any.whl" "deepeval.telemetry.api.capture_login_event"
python inspect_ai_wheel.py "deepeval-4.1.5-py3-none-any.whl" "deepeval.telemetry.api.capture_login_event"
```

[PyPI · 4.1.4 · 2026-07-27](https://pypi.org/project/deepeval/4.1.4/#files) · [PyPI · 4.1.5 · 2026-07-31](https://pypi.org/project/deepeval/4.1.5/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `capture_login_event`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会先查应用里谁引用了 `capture_login_event`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

假如项目要同时支持 4.1.4 和 4.1.5，你会在哪一步检查 `capture_login_event` 是否可用？
