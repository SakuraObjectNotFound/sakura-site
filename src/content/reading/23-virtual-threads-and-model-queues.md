---
category: "technology"
weight: 23
titleEn: "Where Do Model Requests Queue After a Virtual-Thread Upgrade?"
titleZh: "虚拟线程上了线，模型请求在哪里排队？"
descriptionEn: "Virtual threads added plenty of seats. Why is there still a queue at the model API? Run the numbers from a post-JDK 24 deployment."
descriptionZh: "虚拟线程把座位加够了，模型接口前面怎么还排队？拿 JDK 24 之后的实践算一遍并发账。"
bylineEn: "Sandeep Bharadwaj · InfoQ"
bylineZh: "Sandeep Bharadwaj · InfoQ"
signalEn: "Java concurrency · production study"
signalZh: "Java 并发 · 生产实践"
sourceLabelEn: "Read the original InfoQ article"
sourceLabelZh: "阅读 InfoQ 技术原文"
readBasisEn: "Based on the author's experiment and JEP 491. The model-service example is our own."
readBasisZh: "依据作者的实验设计和 JEP 491 撰写。模型服务为本站另举的算例。"
authorNoteEn: "I'd keep the slow endpoint from the author's experiment as a test fixture. A predictable delay makes it easier to see where waiting moves after a change. For a model client I'd log when a call gets a permit and when its first output arrives. A single ten-second latency measurement gives the person on call very little to investigate."
authorNoteZh: "文章里我最想留下的是实验中的那个慢接口。只要它每次都慢得差不多，改一个参数后，就容易看清等待转移到了哪里。我会给模型客户端的监控加上两个时间点：取得调用名额，以及收到第一段输出。把两段时间混在一起，用户等了十秒，值班的人却连该看哪边都不知道。"
questionEn: "Of an 800 ms request, 600 ms elapse waiting for a connection. Which part of the wait would more virtual threads change?"
questionZh: "如果 800 毫秒里有 600 毫秒在等连接，换用更多虚拟线程会改变哪一段等待？"
sourceUrl: "https://www.infoq.com/articles/virtual-threads-after-jdk24/"
sourceDate: "2026-07-31"
publicDomain: false
---

## What stays occupied while a request waits?

The InfoQ experiment uses a downstream endpoint with a roughly 300 ms simulated delay. On JDK 21, a virtual thread blocking while holding a monitor could also occupy its carrier thread. JDK 24 changed monitor handling so the virtual thread can unmount in that situation. It still owns the lock. Another caller needing that lock still has to wait. [JEP 491](https://openjdk.org/jeps/491)

## Eight calls in flight

Suppose a model gateway admits eight calls at a time and each occupies its slot for two seconds. At saturation that gives roughly four completions per second before overhead. Hundreds of Java requests may be waiting, but the ninth model call still needs a slot. With streaming, the first visible word usually arrives while the connection is still carrying the rest of the answer.

Keep inputs, model and output lengths comparable. Record arrival, admission, first output and completion. If raising the limit cuts the wait for admission but produces more upstream throttling, those two observations give you a reason to revisit the limit. [Implement the limit in Java](/blog/bound-model-concurrency-java/)
