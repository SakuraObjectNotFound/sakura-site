---
title: "xgboost 3.4.0 · continuation.run_training_continuation_determinism 增加显式参数 learning_to_rank"
description: "对照 xgboost 的 3.3.0 和 3.4.0 两份 Python 发行文件，continuation.run_training_continuation_determinism 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-04", "source": "https://pypi.org/project/xgboost/3.4.0/#files", "publisher": "xgboost · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.3.0 到 3.4.0 的变化

从 3.3.0 升到 3.4.0 时，先看 `xgboost.testing.continuation.run_training_continuation_determinism` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `learning_to_rank`
- 新增无默认值项 · `learning_to_rank`

## 对照发行文件

对照对象是 `xgboost-3.3.0-py3-none-macosx_12_0_arm64.whl` 与 `xgboost-3.4.0-py3-none-win_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "xgboost-3.3.0-py3-none-macosx_12_0_arm64.whl" "xgboost.testing.continuation.run_training_continuation_determinism"
python inspect_ai_wheel.py "xgboost-3.4.0-py3-none-win_arm64.whl" "xgboost.testing.continuation.run_training_continuation_determinism"
```

[PyPI · 3.3.0 · 2026-06-17](https://pypi.org/project/xgboost/3.3.0/#files) · [PyPI · 3.4.0 · 2026-08-04](https://pypi.org/project/xgboost/3.4.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 3.3.0 上跑通过的 `run_training_continuation_determinism` 调用。把原参数按 3.4.0 的签名绑定一次，查清 `learning_to_rank` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在记录里单列 `learning_to_rank` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `learning_to_rank`？如果拿不到这个值，调用 `run_training_continuation_determinism` 的流程应该在哪一步停下来？
