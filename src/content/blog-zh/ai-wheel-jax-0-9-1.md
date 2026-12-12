---
title: "jax 0.9.1 · collect_profile.collect_profile 增加显式参数 xprof_options"
description: "对照 jax 的 0.8.3 和 0.9.1 两份 Python 发行文件，collect_profile.collect_profile 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-02", "source": "https://pypi.org/project/jax/0.9.1/#files", "publisher": "jax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.8.3 到 0.9.1 的变化

从 0.8.3 升到 0.9.1 时，先看 `jax.collect_profile.collect_profile` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `xprof_options`
- 旧版单有的形参 · `host_tracer_level`, `device_tracer_level`, `python_tracer_level`
- 旧版单有的无默认值项 · `host_tracer_level`, `device_tracer_level`, `python_tracer_level`

## 对照发行文件

对照对象是 `jax-0.8.3-py3-none-any.whl` 与 `jax-0.9.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "jax-0.8.3-py3-none-any.whl" "jax.collect_profile.collect_profile"
python inspect_ai_wheel.py "jax-0.9.1-py3-none-any.whl" "jax.collect_profile.collect_profile"
```

[PyPI · 0.8.3 · 2026-01-29](https://pypi.org/project/jax/0.8.3/#files) · [PyPI · 0.9.1 · 2026-03-02](https://pypi.org/project/jax/0.9.1/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `host_tracer_level`，挑一个具体的值，沿着封装层追到 `collect_profile`。在 0.8.3 和 0.9.1 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `xprof_options` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 0.9.1 里重放一次 `collect_profile` 调用，参数 `host_tracer_level` 最终去了哪里？把外层封装也一起查一遍。
