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

先看看函数名后面那对括号。`old(path)` 要一个路径，`optional(path, *, cache=True)` 还多了一个可以省略的选项。这些参数怎么排、哪些能省，就是这里要读的函数签名。试着把一次调用给出的值放进相应位置，叫参数绑定。

下面三个本地函数只模拟参数关系，名字和默认值都是举例。存为 `bind_test.py`，用 Python 3.10 或更新版本执行 `python bind_test.py`。`bind` 只试着把参数放好，不会去执行函数，`demo/` 这个目录不必真的存在。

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

第三行出现 `check arguments` 正合预期。三次绑定都只传了一个目录名。第二个签名接得住它，第三个要求调用方明确给出 `cache`。如果项目常用 `load(path, True)`，再把 `True` 作为第二个位置参数加进去。星号右侧的参数要求按名称传入。

给循环里的绑定语句换两次参数，每次都从原脚本开始。把结果和这张表对照，表里的“通过”只表示参数能按签名排好位置。

| 传给 bind 的参数 | old | optional | required |
| --- | --- | --- | --- |
| `"demo/"` | 通过 | 通过 | 缺少 cache |
| `"demo/", True` | 位置参数过多 | 位置参数过多 | 位置参数过多 |
| `"demo/", cache=True` | 不接受 cache | 通过 | 通过 |

第二行最容易猜错。看起来后两个函数都有第二个参数，偏偏星号把它放到了只能按名字传入的一侧。脚本里的函数体都只有 `pass`，三行测试谁也没读过文件。

## 回到实际发行包

下载的 `.whl` 文件叫 wheel，是 Python 的一种发行包。用版本记录里的两条命令检查包内源码和元数据，记下模块路径、关键字参数和默认值。若在原来的文件里找不到定义，顺着项目实际导入的入口查，它可能把调用转给了另一个模块。

参数绑定通过后，还要给两个版本相同的测试数据，在隔离环境中比较产物和内存占用。签名本身回答不了这两件事。

[PyPA · Wheel](https://packaging.python.org/en/latest/specifications/binary-distribution-format/) · [Python · Signature.bind](https://docs.python.org/3/library/inspect.html#inspect.Signature.bind)

## 试一次回滚

把 [accelerate 的两次签名变动](/zh/labs/ai-wheel/?case=ai-wheel-accelerate-1-13-0&with=ai-wheel-accelerate-1-16-0#inspect)放在一起，分别记下函数路径。1.13.0 的加载函数和 1.16.0 的估算函数属于两条调用链，不能拼成同一函数的一次变更。

回滚时多测一种组合，旧包搭配新配置。先检查新版写入配置的 `cpu_offload` 是否会原样传给旧函数。若包装层过滤了未知参数，调用可能顺利返回，这时还得从设备上的内存占用确认配置是否生效。还可让同一个测试先调用 `signature(old).bind("demo/", cache=True)`。旧签名会拒绝这个关键字。反方向的调用也测过，才能判断回滚时是否需要同步还原配置。

## 读后有感

我还想着给旧函数省点事，把 `cache=True` 明明白白写在后头，免得它猜。拿旧签名一试，多出来的偏偏就是我这份好心。目录还没打开，回滚演练已经有了第一条记录。

## 思考

把 `optional` 的默认值从 `True` 改成 `False`，旧调用仍然只传 `"demo/"`。两版绑定都显示 OK。要让两版都明确收到“开缓存”，调用那一行该怎么写？
