---
title: "微信小程序 + Spring Boot AI 后端：架构笔记"
description: "沿一条微信小程序消息追踪 Spring Boot 后端，区分用户身份、会话状态和模型调用的职责。"
pubDate: 2026-10-28
updatedDate: "2026-12-26"
tags: ["WeChat", "Spring Boot", "AI", "Architecture"]
featured: false
draft: false
---

用户在小程序里发出一条消息。小程序把登录凭证和请求交给 Spring Boot，由后端核实用户、检查额度，再用服务端保存的密钥调用模型。后面每个超时、审核和用量记录，都能沿这条请求找到归属。

## 流程

```text
小程序
  -> wx.login() -> code
  -> POST /api/auth/login { code }
Spring Boot
  -> code2session -> openid
  -> 签发自己的短期 token
小程序
  -> POST /api/chat，带 token
Spring Boot
  -> 按 openid 限流
  -> 调 LLM
  -> 审核 / 记录
  -> 返回答案
```

小程序永远看不到模型 API key；后端也永远不信客户端传来的 `openid`——它只从 `code2session` 拿。

## 登录

这里只演示如何把临时登录凭证交给后端。客户端还需处理登录失败、网络错误和非成功状态码，拿到自己的会话令牌后再调用问答接口。

```js
wx.login({
  success: ({ code }) => {
    wx.request({
      url: 'https://api.example.com/api/auth/login',
      method: 'POST',
      data: { code },
    });
  },
});
```

服务端把这次登录的 `code`、应用 appId 和 secret 一起交给 `code2session`。先核对调用结果，未拿到有效身份时终止登录。secret 放环境变量或密钥管理，别进仓库。

换完签发自己的 token。不要把微信的 `session_key` 发给客户端，也不要把 `openid` 当 bearer token。用带签名、短过期、可服务端吊销的 token，审计和踢人都方便。

## API 设计

把模型调用收在一个 service 后面：

```java
@PostMapping("/api/chat")
public ChatResponse chat(@RequestBody ChatRequest request, @AuthenticationPrincipal User user) {
  rateLimiter.check(user.openId());
  String answer = chatService.answer(request.message(), user);
  return new ChatResponse(answer);
}
```

`User` 来自你的 token，不来自请求体。请求里如果带了 `userId`，忽略它。

## 流式是麻烦的部分

想按片段显示文字，可以先在目标基础库和真机上验证 `wx.request` 的 `enableChunked` 与 `RequestTask.onChunkReceived`。网络分块和 SSE 事件的边界可能不同。测试一个汉字分到两块、一个事件跨块、多个事件合在一块的情况。解析器需要保留未解完的 UTF-8 字节和未结束的事件。

若还要双向传递取消消息，可以用 `wx.connectSocket` 建立 WebSocket 连接。

- 验证连接身份，校验会话有效期。避免把长期令牌写进连接地址。
- 发一条带 request ID 的 `chat` 消息。
- 服务端推 `delta`，最后 `done`。
- 加心跳和服务端超时。
- 页面隐藏或用户取消时关闭 socket。

第一版嫌 WebSocket 麻烦，就先返回完整答案 + “正在输入”。一个稳定的非流式体验，比一个会断的流式好。

## 限流与配额

按用户限流不是可选项。一个脚本就能把 provider 预算烧光。

- 按 openid 限制每分钟/每天请求数。
- 限制输入、输出 token。
- 多实例时，计数放 Redis，不要放 JVM 内存。
- 超限给明确提示和重试时间。
- 在 provider 侧再加一个全局预算告警。

## 审核与合规

发布前，按运营主体、服务地区、用户群体、模型供应商和数据流向列一张清单，交给负责合规的同事逐项核对。

- 明确输入审核和输出审核的时机。若片段已经展示，事后拦截无法撤回读者看过的文字。
- 只记录排障需要的请求 ID、时间和审核结果。确需跨请求关联时，使用受控的内部标识。
- 列出会发给模型供应商的字段，移除无关个人信息，定好保留期限、删除流程和举报入口。

## 域名与备案

分别列出 HTTPS 接口和 WebSocket 地址，在小程序后台核对域名配置，并在正式校验开启的真机环境下检查登录、问答和断线重连。选定托管地区前，结合账号类型核实域名、备案和平台审核要求。

## 第一版做什么

1. `POST /api/auth/login`，走 `code2session`。
2. `POST /api/chat`，用你自己的 token。
3. Redis 按 openid 限流。
4. 输入/输出审核。
5. 带 request ID 的结构化日志。
6. 非流式稳定后，再上流式。

LLM 调用是简单的部分。登录、配额、审核、备案，才决定它能不能上线。

如果正在做类似系统，想要第二双眼睛看架构，页脚有联系方式。

## 相关阅读

- [Java 里的 Tool Calling](/zh/blog/spring-ai-tool-calling-java/)
- [在现有 Spring Boot 项目里加 RAG](/zh/blog/spring-ai-rag-existing-spring-boot/)
- [Spring AI 还是 LangChain4j](/zh/blog/spring-ai-vs-langchain4j/)

## 读后有感

要试小程序的断线重连，我想挑一句话才讲到一半的时候切个网。假如坐了趟电梯，聊天框就跟我打了两次招呼，我得查查手机显示到了哪儿，服务端又以为我看到了哪儿。

## 思考

假设你给 WebSocket 加了断线续传。手机已经显示第 4 条 `delta`，服务端只收到第 3 条的确认。重连时第 4 条又来了，除了请求编号，每条 `delta` 还得带什么，界面才能认出它？
