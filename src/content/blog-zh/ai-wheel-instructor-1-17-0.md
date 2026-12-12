---
title: "instructor 1.17.0 · cache.load_cached_response 增加显式参数 context"
description: "对照 instructor 的 1.16.0 和 1.17.0 两份 Python 发行文件，cache.load_cached_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-09", "source": "https://pypi.org/project/instructor/1.17.0/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.16.0 到 1.17.0 的变化

从 1.16.0 升到 1.17.0 时，先看 `instructor.cache.load_cached_response` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `context`, `strict`

## 对照发行文件

对照对象是 `instructor-1.16.0-py3-none-any.whl` 与 `instructor-1.17.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "instructor-1.16.0-py3-none-any.whl" "instructor.cache.load_cached_response"
python inspect_ai_wheel.py "instructor-1.17.0-py3-none-any.whl" "instructor.cache.load_cached_response"
```

[PyPI · 1.16.0 · 2026-08-27](https://pypi.org/project/instructor/1.16.0/#files) · [PyPI · 1.17.0 · 2026-09-09](https://pypi.org/project/instructor/1.17.0/#files)

## 在项目里做一次回归测试

保留一条在 1.16.0 下通过的 `load_cached_response` 调用，原样放到 1.17.0 里跑一遍。再按新签名给 `context` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`instructor.cache.load_cached_response` 在 1.17.0 新增了 `context`，并给它留了默认值。我的第一条测试会沿用 1.16.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `instructor.cache.load_cached_response` 的参数？从 1.16.0 升到 1.17.0 后，怎样用一次测试查明 `context` 是否仍由这一层决定？
