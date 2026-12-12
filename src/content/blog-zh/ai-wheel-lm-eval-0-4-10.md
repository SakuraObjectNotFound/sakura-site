---
title: "lm-eval 0.4.10 · utils.truncate_tokens 增加显式参数 side"
description: "对照 lm-eval 的 0.4.9 和 0.4.10 两份 Python 发行文件，utils.truncate_tokens 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-27", "source": "https://pypi.org/project/lm-eval/0.4.10/#files", "publisher": "lm-eval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.4.9 到 0.4.10 的变化

从 0.4.9 升到 0.4.10 时，先看 `lm_eval.models.utils.truncate_tokens` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `side`
- 旧版单有的形参 · `tokenizer`, `strategy`
- 旧版单有的无默认值项 · `tokenizer`

## 对照发行文件

对照对象是 `lm_eval-0.4.9-py3-none-any.whl` 与 `lm_eval-0.4.10-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "lm_eval-0.4.9-py3-none-any.whl" "lm_eval.models.utils.truncate_tokens"
python inspect_ai_wheel.py "lm_eval-0.4.10-py3-none-any.whl" "lm_eval.models.utils.truncate_tokens"
```

[PyPI · 0.4.9 · 2025-06-19](https://pypi.org/project/lm-eval/0.4.9/#files) · [PyPI · 0.4.10 · 2026-01-27](https://pypi.org/project/lm-eval/0.4.10/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `tokenizer`，挑一个具体的值，沿着封装层追到 `truncate_tokens`。在 0.4.9 和 0.4.10 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

升级到 `lm-eval 0.4.10` 时，我会先在配置字典里找 `tokenizer`。`lm_eval.models.utils.truncate_tokens` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `lm_eval.models.utils.truncate_tokens` 的参数？从 0.4.9 升到 0.4.10 后，怎样用一次测试查明 `tokenizer` 是否仍由这一层决定？
