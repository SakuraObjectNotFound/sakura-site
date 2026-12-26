---
title: "WeChat Mini Program + Spring Boot AI Backend: Architecture Notes"
description: "Trace one WeChat Mini Program message through identity, session handling and a model call in Spring Boot."
summaryZh: "沿一条微信小程序消息追踪 Spring Boot 后端，区分用户身份、会话状态和模型调用的职责。"
pubDate: 2026-10-28
updatedDate: "2026-12-26"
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

This client fragment only sends a temporary login code to the backend. Handle login failures, network errors and unsuccessful HTTP statuses before using the returned session token to call the chat endpoint.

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

Send the login code, app ID and secret to the WeChat `code2session` endpoint from the server. Stop the login if the exchange fails or yields no valid identity. Store the secret in a secret manager or environment variable, never in the repository.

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

For incremental output, first test `wx.request` with `enableChunked` and `RequestTask.onChunkReceived` on the target runtime and device. Network chunks can split a UTF-8 character or an SSE event, and one chunk can contain several events. Exercise all three cases and retain incomplete bytes and events between callbacks.

For a bidirectional channel that also carries cancellation messages, use `wx.connectSocket` to open a WebSocket.

- Authenticate the connection and check session expiry. Keep long-lived credentials out of the connection URL.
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

Before launch, map the operating entity, service regions, audience, provider and data flows. Review the applicable requirements with the people responsible for compliance.

- Decide when to moderate input and output. A filter that runs after display cannot retract words a reader has already seen.
- Keep the request ID, time and moderation result needed for diagnostics. Use a controlled internal identifier if correlation across requests is necessary.
- List fields sent to the provider and remove unrelated personal information. Define retention, deletion and reporting procedures.

## Domain and filing

Check the HTTPS and WebSocket domains separately in the mini program console. Test login, chat and reconnect on a real device with production checks enabled. Confirm the domain, filing and platform review requirements for your account before choosing the hosting region.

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

I’d test the mini program by switching networks halfway through a sentence. If an elevator ride leaves me with the same greeting twice, I’d compare how far the phone got with how far the server thinks it got.

## A question to consider

Suppose you add resume support to the WebSocket connection. The phone has shown the fourth `delta` message, but the server has only received an acknowledgement for the third. When the fourth arrives again, what should each `delta` carry besides the request ID so the screen can recognize a repeat?
