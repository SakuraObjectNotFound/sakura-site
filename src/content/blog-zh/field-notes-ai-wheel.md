---
title: "升级 Python 依赖时，怎样查出旧调用会在哪里失败？"
description: "把一组 Python 参数分别绑定到三个版本的函数签名上，筛出需要进一步跑集成测试的调用。"
pubDate: "2026-12-12"
updatedDate: "2026-12-26"
tags: ["Python", "AI Tooling", "Testing"]
draft: false
featured: false
ai: {"kind": "guide", "topic": "connections"}
---

读 [accelerate 的一条版本记录](/zh/labs/ai-wheel/?case=ai-wheel-accelerate-1-13-0) 时，你能确认 `cpu_offload` 出现在了新签名里。要判断自己的任务会不会受影响，还缺两件东西。一个是你实际传入的参数，另一个是省略新参数时使用的默认值。

## 先做一个只测绑定的小实验

下面用三个本地函数模拟接口变化。它们只表示参数关系，名字和默认值都是为了说明问题设置的。用 Python 3.10 或更新版本运行。

```python
from inspect import signature

def old(path): pass
def optional(path, *, cache=True): pass
def required(path, *, cache): pass

for fn in (old, optional, required):
    try:
        signature(fn).bind("demo/")
        print(fn.__name__, "OK")
    except TypeError:
        print(fn.__name__, "check arguments")
```

```text
old OK
optional OK
required check arguments
```

三次调用只传一个目录。第二个签名接得住它，第三个要求调用方明确给出 `cache`。如果项目常用 `load(path, True)`，再把 `True` 作为第二个位置参数加进去。星号右侧的参数要求按名称传入。

## 回到实际发行包

用版本记录里的两个命令检查下载的 wheel 文件，记下模块路径、关键字参数和默认值。一个定义在新包里找不到时，接着查项目实际导入的入口，它可能转发到别的模块。脚本只读取压缩包内的源码和元数据。

参数绑定通过后，还要给两个版本相同的测试数据，在隔离环境中比较产物和内存占用。签名本身回答不了这两件事。

[PyPA · Wheel](https://packaging.python.org/en/latest/specifications/binary-distribution-format/) · [Python · Signature.bind](https://docs.python.org/3/library/inspect.html#inspect.Signature.bind)

## 试一次回滚

把 [accelerate 的两次签名变动](/zh/labs/ai-wheel/?case=ai-wheel-accelerate-1-13-0&with=ai-wheel-accelerate-1-16-0#inspect)放在一起，分别记下函数路径。1.13.0 的加载函数和 1.16.0 的估算函数属于两条调用链，不能拼成同一函数的一次变更。

回滚时多测一种组合，旧包搭配新配置。先检查新版写入配置的 `cpu_offload` 是否会原样传给旧函数。若包装层过滤了未知参数，调用可能顺利返回，这时还得从设备上的内存占用确认配置是否生效。还可让同一个测试先调用 `signature(old).bind("demo/", cache=True)`。旧签名会拒绝这个关键字。反方向的调用也测过，才能判断回滚时是否需要同步还原配置。

## 读后有感

看到新版多了 `cpu_offload`，我想先翻出项目里真正调用它的那一行。练习里的 `cache` 倒提醒了我，有时调用方只写了个路径。两版函数都肯收下这个路径，我还得查查没写出来的开关各自取了什么值。

## 思考

换一个能实际读取文件的程序，假设新版把缓存从默认开改成了默认关。连续打开同一份文件两次，除了看快慢，你还会查哪条记录来确认第二次有没有用上缓存？
