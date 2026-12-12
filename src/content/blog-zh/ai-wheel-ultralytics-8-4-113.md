---
title: "ultralytics 8.4.113 · BaseModel.predict 移除显式参数 visualize"
description: "对照 ultralytics 的 8.4.112 和 8.4.113 两份 Python 发行文件，BaseModel.predict 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/ultralytics/8.4.113/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 8.4.112 到 8.4.113 的变化

从 8.4.112 升到 8.4.113 时，先看 `ultralytics.nn.tasks.BaseModel.predict` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `visualize`

## 对照发行文件

对照对象是 `ultralytics-8.4.112-py3-none-any.whl` 与 `ultralytics-8.4.113-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "ultralytics-8.4.112-py3-none-any.whl" "ultralytics.nn.tasks.BaseModel.predict"
python inspect_ai_wheel.py "ultralytics-8.4.113-py3-none-any.whl" "ultralytics.nn.tasks.BaseModel.predict"
```

[PyPI · 8.4.112 · 2026-07-29](https://pypi.org/project/ultralytics/8.4.112/#files) · [PyPI · 8.4.113 · 2026-07-30](https://pypi.org/project/ultralytics/8.4.113/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `visualize`，挑一个具体的值，沿着封装层追到 `predict`。在 8.4.112 和 8.4.113 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会在记录里单列 `visualize` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 8.4.113 里重放一次 `predict` 调用，参数 `visualize` 最终去了哪里？把外层封装也一起查一遍。
