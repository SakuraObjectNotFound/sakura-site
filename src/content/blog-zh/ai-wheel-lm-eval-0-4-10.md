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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "lm_eval-0.4.9-py3-none-any.whl" "lm_eval.models.utils.truncate_tokens"
python inspect_ai_wheel.py "lm_eval-0.4.10-py3-none-any.whl" "lm_eval.models.utils.truncate_tokens"
```

[PyPI · 0.4.9 · 2025-06-19](https://pypi.org/project/lm-eval/0.4.9/#files) · [PyPI · 0.4.10 · 2026-01-27](https://pypi.org/project/lm-eval/0.4.10/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `tokenizer`，挑一个具体的值，沿着封装层追到 `truncate_tokens`。在 0.4.9 和 0.4.10 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会在记录里单列 `side` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 0.4.10 里重放一次 `truncate_tokens` 调用，参数 `tokenizer` 最终去了哪里？把外层封装也一起查一遍。
