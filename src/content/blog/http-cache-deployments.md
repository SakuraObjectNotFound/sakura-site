---
title: "Why a successful deployment can still serve an old page"
description: "Reproduce a 200, 304, 200 sequence and use headers and bytes to distinguish browser caches, shared caches and an old build."
pubDate: "2026-12-15"
tags: ["Deep dives","HTTP","Web","Caching"]
summaryZh: "复现 200、304、200 三次响应，通过响应头和文件内容区分浏览器缓存、共享缓存与旧构建。"
featured: false
draft: false
updatedDate: "2026-12-18"
---

I once replaced the bilingual introductions on this site. My first public check found the new phrases at thirteen of seventeen addresses. Both home pages and the two language editions of the featured article still showed older text. A later check passed all seventeen. It would have been very easy to write “the cache cleared” in the incident notes.

The checks spanned a deployment change. I had not kept enough evidence to identify the layer that answered each request. A release in progress, a shared cache and reuse in a browser are all possibilities. I wanted a way to tell them apart next time.

## Start with a sentence unique to the release

I pick a visible phrase, ideally a complete fragment from a featured card. Find it in the built HTML, request the public URL and inspect what the browser finally displays. Each check answers a different question.

If the build lacks the phrase, check the branch, language directory, content collection and draft flag. A changed source file can still lose the selection for the front page. If the response has the phrase but the rendered page loses it, look for a script replacing initial HTML with an older catalogue. This site has initial article cards and a separate catalogue for filtering. Both deserve a check.

A small release manifest can record the commit, finish time and hashes of critical outputs. Compare hashes only over equivalent representations. Transfer compression or runtime additions can change the bytes.

## What a 304 actually saves

Save this Python 3.12 standard library example as `editions.py` and run `python3 editions.py`. It binds a temporary server to loopback on an allocated port and shuts it down at the end. The client explicitly sends back the previous tag.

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

On Python 3.12.3, leaving out the access log, standard output reads as follows.

```text
200 b'edition one'
304 b''
200 b'edition two'
```

Focus on the middle line, `304 b''`. Clear the page on the strength of those empty bytes and the reader gets a blank screen.

The first response contains `edition one` and an `ETag` identifying that version. The client puts the tag in `If-None-Match` on the second request. In effect it says, “I have this version. Send the page if it has changed.” The server checks, finds no change and returns 304 with zero body bytes. A cache would show the stored copy of `edition one`. This little client keeps only the tag and skips storage and display.

On the third request the bytes have changed. The digest changes too, so the server returns a full new body. The example covers GET with one exactly matching tag. A production implementation also deals with lists, weak comparison, wildcards and content negotiation. Leave that work to an HTTP implementation.

## Who gets to reuse a copy?

The name `no-cache` causes remarkable confusion. A response can be stored, but successful validation is required before it can satisfy another request. `no-store` tells a cache to avoid storing that response. It cannot travel the world recalling older copies already distributed.

Suppose `max-age=600` and the apparent age on receipt is about 540 seconds. That leaves roughly 60 seconds of freshness. A proper age calculation also considers transmission delays. Record `Age`, `Date`, `Cache-Control`, `ETag` and `Vary` along with the request language, complete URL and time. A missing cache-hit marker alone cannot identify the origin as the responder.

| Observation | Useful next check |
|---|---|
| Built output already old | Inspect build inputs and selected article |
| Same URL alternates between versions | Log versions and deployment times, grouping by available node clues |
| Fresh HTML, stale after a filter | Fetch the JSON separately and compare policy and version |
| Only one browser affected | Inspect response source, offline storage and page restoration |

## Let assets have different lifetimes

For a frequently edited public entry page I favour storage with validation or a short freshness lifetime the publication can tolerate. Scripts and styles whose filenames change with their content can have long lifetimes. Make new resources available before HTML refers to them. Retain the previous files long enough for older pages to load their dependencies.

Account-specific responses deserve separate treatment so that shared caches cannot mix users. A random query parameter can help compare paths, but it may create a different cache key. For the last acceptance check I always use the address a reader bookmarked.

## Sources and further reading

[RFC 9111 on caching](https://www.rfc-editor.org/rfc/rfc9111.html) · [Conditional requests](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.2) · [MDN caching guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)

[Shifting page boundaries](/blog/sqlite-seek-pagination/) · [A network round trip](/blog/bandwidth-and-latency/)

## Reflections

“It’s fixed here.” The reader refreshes and gets yesterday again. If I save only the triumphant final screenshot, I can’t even explain the old page I saw myself. I’d keep the first response from each of the four URLs.

## A question to consider

The new headline is on the homepage but missing from search. What one marker would you put on both the page and the index to compare them?
