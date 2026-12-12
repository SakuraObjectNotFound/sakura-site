---
title: "lm-eval 0.4.12 · utils.chunks 增加显式参数 _iter"
description: "对照 lm-eval 的 0.4.11 和 0.4.12 两份 Python 发行文件，utils.chunks 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-11", "source": "https://pypi.org/project/lm-eval/0.4.12/#files", "publisher": "lm-eval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.4.11 到 0.4.12 的变化

从 0.4.11 升到 0.4.12 时，先看 `lm_eval.models.utils.chunks` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `_iter`
- 旧版单有的形参 · `iter`
- 新增无默认值项 · `_iter`
- 旧版单有的无默认值项 · `iter`

## 对照发行文件

对照对象是 `lm_eval-0.4.11-py3-none-any.whl` 与 `lm_eval-0.4.12-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "lm_eval-0.4.11-py3-none-any.whl" "lm_eval.models.utils.chunks"
python inspect_ai_wheel.py "lm_eval-0.4.12-py3-none-any.whl" "lm_eval.models.utils.chunks"
```

[PyPI · 0.4.11 · 2026-02-13](https://pypi.org/project/lm-eval/0.4.11/#files) · [PyPI · 0.4.12 · 2026-05-11](https://pypi.org/project/lm-eval/0.4.12/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.4.11 上跑通过的 `chunks` 调用。把原参数按 0.4.12 的签名绑定一次，查清 `_iter` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

`lm_eval.models.utils.chunks` 在 0.4.12 要求提供 `_iter`，而 0.4.11 里的 `iter` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `lm_eval.models.utils.chunks` 的参数？从 0.4.11 升到 0.4.12 后，怎样用一次测试查明 `_iter` 是否仍由这一层决定？
