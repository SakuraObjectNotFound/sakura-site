---
title: "weave 0.52.24 · op.setup_dunder_weave_dict 增加显式参数 op"
description: "对照 weave 的 0.52.23 和 0.52.24 两份 Python 发行文件，op.setup_dunder_weave_dict 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-15", "source": "https://pypi.org/project/weave/0.52.24/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.52.23 到 0.52.24 的变化

从 0.52.23 升到 0.52.24 时，先看 `weave.trace.op.setup_dunder_weave_dict` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `op`
- 新增无默认值项 · `op`

## 对照发行文件

对照对象是 `weave-0.52.23-py3-none-any.whl` 与 `weave-0.52.24-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "weave-0.52.23-py3-none-any.whl" "weave.trace.op.setup_dunder_weave_dict"
python inspect_ai_wheel.py "weave-0.52.24-py3-none-any.whl" "weave.trace.op.setup_dunder_weave_dict"
```

[PyPI · 0.52.23 · 2026-01-08](https://pypi.org/project/weave/0.52.23/#files) · [PyPI · 0.52.24 · 2026-01-15](https://pypi.org/project/weave/0.52.24/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.52.23 上跑通过的 `setup_dunder_weave_dict` 调用。把原参数按 0.52.24 的签名绑定一次，查清 `op` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会在记录里单列 `op` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `op`？如果拿不到这个值，调用 `setup_dunder_weave_dict` 的流程应该在哪一步停下来？
