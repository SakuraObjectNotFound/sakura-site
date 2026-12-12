---
title: "dspy 3.2.0 · clients.configure_cache 增加显式参数 restrict_pickle"
description: "对照 dspy 的 3.1.3 和 3.2.0 两份 Python 发行文件，clients.configure_cache 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-21", "source": "https://pypi.org/project/dspy/3.2.0/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.1.3 到 3.2.0 的变化

从 3.1.3 升到 3.2.0 时，先看 `dspy.clients.configure_cache` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `restrict_pickle`, `safe_types`

## 对照发行文件

对照对象是 `dspy-3.1.3-py3-none-any.whl` 与 `dspy-3.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "dspy-3.1.3-py3-none-any.whl" "dspy.clients.configure_cache"
python inspect_ai_wheel.py "dspy-3.2.0-py3-none-any.whl" "dspy.clients.configure_cache"
```

[PyPI · 3.1.3 · 2026-02-05](https://pypi.org/project/dspy/3.1.3/#files) · [PyPI · 3.2.0 · 2026-04-21](https://pypi.org/project/dspy/3.2.0/#files)

## 在项目里做一次回归测试

保留一条在 3.1.3 下通过的 `configure_cache` 调用，原样放到 3.2.0 里跑一遍。再按新签名给 `restrict_pickle` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`dspy.clients.configure_cache` 在 3.2.0 新增了 `restrict_pickle`，并给它留了默认值。我的第一条测试会沿用 3.1.3 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `dspy.clients.configure_cache` 的参数？从 3.1.3 升到 3.2.0 后，怎样用一次测试查明 `restrict_pickle` 是否仍由这一层决定？
