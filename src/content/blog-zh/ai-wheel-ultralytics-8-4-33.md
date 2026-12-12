---
title: "ultralytics 8.4.33 · tuner.run_ray_tune 增加显式参数 iterations"
description: "对照 ultralytics 的 8.4.32 和 8.4.33 两份 Python 发行文件，tuner.run_ray_tune 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/ultralytics/8.4.33/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 8.4.32 到 8.4.33 的变化

从 8.4.32 升到 8.4.33 时，先看 `ultralytics.utils.tuner.run_ray_tune` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `iterations`, `search_alg`
- 旧版单有的形参 · `max_samples`

## 对照发行文件

对照对象是 `ultralytics-8.4.32-py3-none-any.whl` 与 `ultralytics-8.4.33-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "ultralytics-8.4.32-py3-none-any.whl" "ultralytics.utils.tuner.run_ray_tune"
python inspect_ai_wheel.py "ultralytics-8.4.33-py3-none-any.whl" "ultralytics.utils.tuner.run_ray_tune"
```

[PyPI · 8.4.32 · 2026-03-30](https://pypi.org/project/ultralytics/8.4.32/#files) · [PyPI · 8.4.33 · 2026-03-31](https://pypi.org/project/ultralytics/8.4.33/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `max_samples`，挑一个具体的值，沿着封装层追到 `run_ray_tune`。在 8.4.32 和 8.4.33 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

升级到 `ultralytics 8.4.33` 时，我会先在配置字典里找 `max_samples`。`ultralytics.utils.tuner.run_ray_tune` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `ultralytics.utils.tuner.run_ray_tune` 的参数？从 8.4.32 升到 8.4.33 后，怎样用一次测试查明 `max_samples` 是否仍由这一层决定？
