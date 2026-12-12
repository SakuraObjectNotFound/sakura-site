---
title: "haystack-ai 3.0.0 · logging.configure_logging 增加显式参数 logger_name"
description: "对照 haystack-ai 的 2.31.0 和 3.0.0 两份 Python 发行文件，logging.configure_logging 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/haystack-ai/3.0.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.31.0 到 3.0.0 的变化

从 2.31.0 升到 3.0.0 时，先看 `haystack.logging.configure_logging` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `logger_name`, `propagate`, `configure_structlog`

## 对照发行文件

对照对象是 `haystack_ai-2.31.0-py3-none-any.whl` 与 `haystack_ai-3.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "haystack_ai-2.31.0-py3-none-any.whl" "haystack.logging.configure_logging"
python inspect_ai_wheel.py "haystack_ai-3.0.0-py3-none-any.whl" "haystack.logging.configure_logging"
```

[PyPI · 2.31.0 · 2026-07-08](https://pypi.org/project/haystack-ai/2.31.0/#files) · [PyPI · 3.0.0 · 2026-07-20](https://pypi.org/project/haystack-ai/3.0.0/#files)

## 在项目里做一次回归测试

保留一条在 2.31.0 下通过的 `configure_logging` 调用，原样放到 3.0.0 里跑一遍。再按新签名给 `logger_name` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`haystack.logging.configure_logging` 在 3.0.0 新增了 `logger_name`，并给它留了默认值。我的第一条测试会沿用 2.31.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `haystack.logging.configure_logging` 的参数？从 2.31.0 升到 3.0.0 后，怎样用一次测试查明 `logger_name` 是否仍由这一层决定？
