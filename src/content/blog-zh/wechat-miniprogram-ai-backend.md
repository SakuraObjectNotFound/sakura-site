---
title: "微信小程序 + Spring Boot AI 后端：架构笔记"
description: "当客户端是微信小程序：登录、WebSocket 流式、按 openid 限流、内容审核，以及域名/备案这些容易漏的约束。"
pubDate: 2026-10-28
updatedDate: "2026-12-12"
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

客户端：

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

服务端用 appId + secret 换 `code2session`。secret 放环境变量或密钥管理，别进仓库。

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

`wx.request` 不支持 SSE。想逐 token 输出，就用 `wx.connectSocket` 走 WebSocket：

- 用同一个 token 认证 socket。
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

如果面向中国大陆用户，生成式 AI 的监管要求比普通聊天应用更严。内容审核、数据处理、模型供应商选择，都不只是工程细节。上线前按你的主体和场景找法务/合规确认。

工程上至少：

- 审核用户输入和模型输出。
- 留审计日志：request ID、openid、时间、审核结果。
- 不把不必要的个人数据发给模型供应商。
- 定好保留和删除策略。
- 提供举报/申诉入口。

面向海外用户，则可能适用 GDPR 或当地隐私法。架构类似，政策不同。

## 域名与备案

微信要求把请求域名配到小程序后台。中国大陆主体通常需要域名备案；具体以你的账号类型和托管地区为准。海外后端 + 未备案域名，很可能成为上线拦路虎。

这也是“把后端随便放个海外 VPS”不能回答全部问题的原因。先确认域名和备案约束。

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

手机从无线网络切到蜂窝网络时，最后一条消息可能已经送到服务端，回执还在路上。我会让客户端在重连后带上最后确认的消息序号，把恢复对话和创建新回答分成两次操作。

## 思考

用户切回小程序，看见一条只显示了一半的回复。服务器已经生成完了，你会从哪一段开始补发？
