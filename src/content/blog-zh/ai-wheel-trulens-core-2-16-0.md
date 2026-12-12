---
title: "trulens-core 2.16.0 · HookService.ingest 增加显式参数 environ"
description: "对照 trulens-core 的 2.15.0 和 2.16.0 两份 Python 发行文件，HookService.ingest 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-19", "source": "https://pypi.org/project/trulens-core/2.16.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.15.0 到 2.16.0 的变化

从 2.15.0 升到 2.16.0 时，先看 `trulens.core.otel.client_hooks.service.HookService.ingest` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `environ`

## 对照发行文件

对照对象是 `trulens_core-2.15.0-py3-none-any.whl` 与 `trulens_core-2.16.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "trulens_core-2.15.0-py3-none-any.whl" "trulens.core.otel.client_hooks.service.HookService.ingest"
python inspect_ai_wheel.py "trulens_core-2.16.0-py3-none-any.whl" "trulens.core.otel.client_hooks.service.HookService.ingest"
```

[PyPI · 2.15.0 · 2026-10-05](https://pypi.org/project/trulens-core/2.15.0/#files) · [PyPI · 2.16.0 · 2026-10-19](https://pypi.org/project/trulens-core/2.16.0/#files)

## 在项目里做一次回归测试

保留一条在 2.15.0 下通过的 `ingest` 调用，原样放到 2.16.0 里跑一遍。再按新签名给 `environ` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`trulens.core.otel.client_hooks.service.HookService.ingest` 在 2.16.0 新增了 `environ`，并给它留了默认值。我的第一条测试会沿用 2.15.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.16.0 调用 `ingest` 时，省略 `environ` 会取什么值？你准备拿哪一项结果和 2.15.0 对照？
