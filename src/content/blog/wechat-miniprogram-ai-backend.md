---
title: "WeChat Mini Program + Spring Boot AI Backend: Architecture Notes"
description: "What changes when the client is a WeChat mini program: auth, streaming, rate limits, moderation, and the compliance details teams miss."
summaryZh: "当客户端是微信小程序：登录、WebSocket 流式、按 openid 限流、内容审核，以及域名/备案这些容易漏的约束。"
pubDate: 2026-10-28
updatedDate: "2026-12-12"
tags: ["WeChat", "Spring Boot", "AI", "Architecture"]
featured: false
draft: false
---

A reader sends a message from a WeChat mini program. Spring Boot verifies the user, checks the allowance and calls the model with a credential held on the server. Following that request gives timeouts, moderation and usage records a definite owner.

## The flow

```text
Mini program
  -> wx.login() -> code
  -> POST /api/auth/login { code }
Spring Boot
  -> code2session -> openid
  -> issues its own short-lived token
Mini program
  -> POST /api/chat with token
Spring Boot
  -> rate limit by openid
  -> call LLM
  -> moderate / log
  -> return answer
```

The mini program never sees the provider API key. The backend never trusts an `openid` sent by the client; it derives it from `code2session`.

## Authentication

On the client:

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

On the server, exchange the code with WeChat's `code2session` endpoint using the app ID and secret. Store the secret in a secret manager or environment variable, never in the repository.

Issue your own token after the exchange. Do not pass the WeChat `session_key` to the client, and do not use `openid` as a bearer token. A signed, short-lived token with a server-side session record is easier to revoke and audit.

## API design

Keep the model call behind a small service:

```java
@PostMapping("/api/chat")
public ChatResponse chat(@RequestBody ChatRequest request, @AuthenticationPrincipal User user) {
  rateLimiter.check(user.openId());
  String answer = chatService.answer(request.message(), user);
  return new ChatResponse(answer);
}
```

The `User` comes from your token, not from the request body. If the request contains a `userId`, ignore it.

## Streaming is the awkward part

`wx.request` does not support Server-Sent Events. If you want token-by-token output, use `wx.connectSocket` and stream over a WebSocket:

- Authenticate the socket with the same token.
- Send a `chat` message with a request ID.
- Server sends `delta` messages, then `done`.
- Add a heartbeat and a server-side timeout.
- Close the socket when the page is hidden or the user cancels.

If WebSocket is too much for the first version, return a complete answer and show a typing indicator. A good non-streaming UX is better than a broken streaming one.

## Rate limits and quota

Per-user limits are not optional. A single script can burn your provider budget.

- Limit requests per openid per minute and per day.
- Limit input and output tokens.
- Store counters in Redis, not in JVM memory, if you run more than one instance.
- Return a clear message and a retry-after when the limit is hit.
- Add a global budget alarm at the provider level.

## Moderation and compliance

If the mini program serves users in mainland China, the regulatory environment around generative AI is stricter than a typical chat app. Content moderation, data handling, and provider choice are not just engineering details. Confirm the requirements for your entity and use case with legal/compliance before launch.

Engineering-wise, at minimum:

- Moderate user input and model output.
- Keep an audit log with request ID, openid, timestamp, and moderation result.
- Avoid sending unnecessary personal data to the model provider.
- Define retention and deletion policies.
- Provide a way to report or appeal a bad answer.

If you serve users outside mainland China, GDPR and local privacy rules may apply instead. The architecture is similar; the policy is not.

## Domain and filing

WeChat requires the request domain to be configured in the mini program admin. For mainland China accounts, the domain generally needs ICP filing; confirm this for your account type and hosting region before building the integration. An overseas backend with an unfiled domain can become a launch blocker.

This is also why "just put the backend on a cheap overseas VPS" is not a complete answer for a mainland mini program. Check the domain and filing constraints first.

## What I would build first

1. `POST /api/auth/login` with `code2session`.
2. `POST /api/chat` with your own token.
3. Redis rate limiting per openid.
4. Input/output moderation.
5. Structured logs with a request ID.
6. Streaming only after the non-streaming path is stable.

The LLM call is the easy part. The auth, quota, moderation, and filing work is what makes it shippable.

If you are building this and want a second pair of eyes on the architecture, the contact link is in the footer.

## Related

- [Tool calling in Java](/blog/spring-ai-tool-calling-java/)
- [Add RAG to an existing Spring Boot app](/blog/spring-ai-rag-existing-spring-boot/)
- [Spring AI vs LangChain4j](/blog/spring-ai-vs-langchain4j/)

## Reflections

When a phone switches from Wi-Fi to mobile data, a message can reach the server just as its acknowledgement goes missing. I would reconnect with the last acknowledged sequence number and keep resuming a conversation separate from starting a fresh reply.

## A question to consider

The reader returns to a half-rendered reply that the server has already finished. Where should replay begin?
