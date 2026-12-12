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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "lm_eval-0.4.11-py3-none-any.whl" "lm_eval.models.utils.chunks"
python inspect_ai_wheel.py "lm_eval-0.4.12-py3-none-any.whl" "lm_eval.models.utils.chunks"
```

[PyPI · 0.4.11 · 2026-02-13](https://pypi.org/project/lm-eval/0.4.11/#files) · [PyPI · 0.4.12 · 2026-05-11](https://pypi.org/project/lm-eval/0.4.12/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.4.11 上跑通过的 `chunks` 调用。把原参数按 0.4.12 的签名绑定一次，查清 `_iter` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `_iter` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `_iter`？如果拿不到这个值，调用 `chunks` 的流程应该在哪一步停下来？
