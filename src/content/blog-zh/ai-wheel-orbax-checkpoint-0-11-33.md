---
title: "orbax-checkpoint 0.11.33 · test_utils.create_single_replica_restore_args 移除显式参数 replica_axis_index"
description: "对照 orbax-checkpoint 的 0.11.32 和 0.11.33 两份 Python 发行文件，test_utils.create_single_replica_restore_args 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-18", "source": "https://pypi.org/project/orbax-checkpoint/0.11.33/#files", "publisher": "orbax-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.11.32 到 0.11.33 的变化

从 0.11.32 升到 0.11.33 时，先看 `orbax.checkpoint.test_utils.create_single_replica_restore_args` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `replica_axis_index`
- 旧版单有的无默认值项 · `replica_axis_index`

## 对照发行文件

对照对象是 `orbax_checkpoint-0.11.32-py3-none-any.whl` 与 `orbax_checkpoint-0.11.33-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "orbax_checkpoint-0.11.32-py3-none-any.whl" "orbax.checkpoint.test_utils.create_single_replica_restore_args"
python inspect_ai_wheel.py "orbax_checkpoint-0.11.33-py3-none-any.whl" "orbax.checkpoint.test_utils.create_single_replica_restore_args"
```

[PyPI · 0.11.32 · 2026-01-20](https://pypi.org/project/orbax-checkpoint/0.11.32/#files) · [PyPI · 0.11.33 · 2026-02-18](https://pypi.org/project/orbax-checkpoint/0.11.33/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `replica_axis_index`，挑一个具体的值，沿着封装层追到 `create_single_replica_restore_args`。在 0.11.32 和 0.11.33 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `replica_axis_index` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 0.11.33 里重放一次 `create_single_replica_restore_args` 调用，参数 `replica_axis_index` 最终去了哪里？把外层封装也一起查一遍。
