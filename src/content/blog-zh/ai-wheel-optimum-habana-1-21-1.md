---
title: "optimum-habana 1.21.1 · security_patches.gaudi_get_cached_module_file 的新定义"
description: "逐项比对 optimum-habana 1.21.0 与 1.21.1 的 Python 源文件，本次记录定位到 security_patches.gaudi_get_cached_module_file。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-09-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-03", "source": "https://pypi.org/project/optimum-habana/1.21.1/#files", "publisher": "optimum-habana · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.21.0 到 1.21.1 的变化

在扫描到的源码中，`optimum.habana.diffusers.security_patches.gaudi_get_cached_module_file` 的定义出现于 1.21.1，另一份 wheel 中同一路径没有对应定义。

显式形参：`pretrained_model_name_or_path`, `module_file`

其中没有默认值的形参为 `pretrained_model_name_or_path`, `module_file`。

## 对照发行文件

对照对象是 `optimum_habana-1.21.0-py3-none-any.whl` 与 `optimum_habana-1.21.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "optimum_habana-1.21.0-py3-none-any.whl" "optimum.habana.diffusers.security_patches.gaudi_get_cached_module_file"
python inspect_ai_wheel.py "optimum_habana-1.21.1-py3-none-any.whl" "optimum.habana.diffusers.security_patches.gaudi_get_cached_module_file"
```

[PyPI · 1.21.0 · 2026-04-16](https://pypi.org/project/optimum-habana/1.21.0/#files) · [PyPI · 1.21.1 · 2026-09-03](https://pypi.org/project/optimum-habana/1.21.1/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `gaudi_get_cached_module_file`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

在 1.21.1 的源码里，`optimum.habana.diffusers.security_patches.gaudi_get_cached_module_file` 是同步定义。1.21.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 1.21.0 和 1.21.1，你会在哪一步检查 `gaudi_get_cached_module_file` 是否可用？
