---
title: "部署已经成功，读者为什么还在看昨天的首页？"
description: "复现 200、304、200 三次响应，通过响应头和文件内容区分浏览器缓存、共享缓存与旧构建。"
pubDate: "2026-12-15"
tags: ["技术长文","HTTP","Web","Caching"]
featured: false
draft: false
updatedDate: "2026-12-18"
---

我给本站换过一次中英文简介。公网核对十七个地址时，第一轮有十三个读到了新句子，中英文首页和两篇对应的推荐页还留着旧内容。重新核对，十七个都对上了。整个过程最容易写下的结论是「清缓存就好了」。

可当时测试横跨发布切换，我没有保留足以判定每个请求由哪一层处理的证据。发布中读到旧版本、节点有缓存、浏览器复用本地副本，都值得调查。与其给缓存扣一顶摘不下来的帽子，我更想知道，下次用哪几个观察值能把它们分开。

## 从一句只属于新版本的话开始

我会选一段只在新版出现的可见文字，最好是推荐卡片里的完整短语。先在本地生成的 HTML 中找，再请求公开地址，最后看浏览器渲染出来的页面。三次检查回答不同的问题。

构建产物没这句话，就先查构建分支、语言目录、内容集合和草稿标记。源文件改好了，静态页面生成时仍可能用了另一张卡片。公网响应已经含有新句子，页面却展示旧内容，就该检查脚本是否又拿一份旧目录覆盖了初始 HTML。本站文章列表有初始卡片和筛选后加载的目录数据，这两份都值得单独核对。

为方便以后查证，发布记录里可以存一个很小的版本清单。写下提交号、构建结束时间和几份关键产物的摘要。拿正文摘要比较时要保证取的是相同表示，传输压缩和运行时插入的内容都可能改变字节。

## 304 到底省掉了什么

用 Python 3.12 标准库开一台只监听本机的临时服务器。把代码存为 `editions.py`，执行 `python3 editions.py`。系统分配端口，程序结束后关闭。客户端显式带回上一次的标签，便于看清每一步。

```python
from hashlib import sha256
from http.client import HTTPConnection
from http.server import BaseHTTPRequestHandler, HTTPServer
from threading import Thread

class Page(BaseHTTPRequestHandler):
    content = b"edition one"

    def do_GET(self):
        body = self.content
        tag = '"' + sha256(body).hexdigest() + '"'
        same = self.headers.get("If-None-Match") == tag
        self.send_response(304 if same else 200)
        self.send_header("ETag", tag)
        self.send_header("Cache-Control", "no-cache")
        if not same:
            self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if not same:
            self.wfile.write(body)

with HTTPServer(("127.0.0.1", 0), Page) as server:
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    headers = {}
    try:
        for body in (b"edition one", b"edition one", b"edition two"):
            Page.content = body
            conn = HTTPConnection(*server.server_address, timeout=3)
            conn.request("GET", "/", headers=headers)
            res = conn.getresponse()
            print(res.status, res.read())
            headers["If-None-Match"] = res.getheader("ETag")
            conn.close()
    finally:
        server.shutdown()
        thread.join()
```

在 Python 3.12.3 上，略去服务器访问日志，标准输出是下面三行。

```text
200 b'edition one'
304 b''
200 b'edition two'
```

先看中间那行 `304 b''`。照这行字把页面清空，读者就只能看白屏了。

第一次请求拿到 `edition one`，还有标记这份内容的 `ETag`。第二次客户端把标签放进 `If-None-Match`，等于说“我有这一版，变了再给我发”。服务器核对过，确实没变，回了 304。这次传来的正文字节数是 0。正常缓存会拿出上次存的 `edition one` 给读者看。这个小程序只记标签，省略了保存和显示正文的步骤。

第三次正文改了，摘要也变了，于是服务器交付完整新版。示例只覆盖单个完全相同的标签和 GET。正式 HTTP 实现还要处理标签列表、弱比较、通配符与内容协商，别把这段等号判断直接搬进网关。

## 谁可以直接拿旧副本

`no-cache` 这个名字很会制造误会。响应可以被存下来，再次用于满足请求前需要成功验证。`no-store` 要求缓存不要存储这次响应。它无法替你走遍世界，回收之前已经分发出去的旧副本。

如果页面标着 `max-age=600`，缓存拿到时已经有约 540 秒年龄，通常只剩约 60 秒新鲜期。算年龄还涉及传输等因素，这里取近似。对照响应里的 `Age`、`Date`、`Cache-Control`、`ETag` 和 `Vary`，再记录请求语言、完整地址和时间。缺少某个缓存命中标记，不能单独证明访问到了源站。

| 观察 | 下一步最值钱的检查 |
|---|---|
| 本地产物已旧 | 查实际构建输入和选中的文章 |
| 新旧内容在同一地址交替 | 记录响应版本和部署时间，按节点线索分组 |
| HTML 新、筛选后旧 | 单独请求目录 JSON，比较版本和缓存规则 |
| 只有某个浏览器旧 | 看网络面板的响应来源、离线存储和页面恢复行为 |

## 让不同寿命的资源各过各的日子

对公开且经常变动的入口 HTML，我倾向于允许存储并验证，或给出业务能接受的短新鲜期。文件名带内容摘要、改动就换地址的脚本和样式可以长时间缓存。先保证新资源可取，再让 HTML 指向它们。旧资源保留一段覆盖旧页面存活期的时间，免得读者打开昨天的页面却找不到脚本。

登录状态和个人信息另做判断，避免让共享缓存跨用户复用。临时加个随机查询参数可以用来对照路径，可它可能改变缓存键，不能证明原来的地址已经恢复。验收的最后一次请求，我一定用读者书签里的原地址。

## 资料与延伸阅读

[RFC 9111 缓存语义](https://www.rfc-editor.org/rfc/rfc9111.html) · [条件请求](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.2) · [MDN 的缓存指南](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)

[翻页边界怎么变了](/zh/blog/sqlite-seek-pagination/) · [网络里的一次往返](/zh/blog/bandwidth-and-latency/)

## 读后有感

“我这边已经好了。”这句话说完，读者刷新一下，还是昨天。我要是只留最后那张成功的截图，连自己刚才看见的旧页面都没法解释。四个地址第一次读到什么，值得各留一份。

## 思考

首页已经有了新标题，站内还搜不到它。只能给页面和索引各添一个小标记，你会让两边都写上什么？
