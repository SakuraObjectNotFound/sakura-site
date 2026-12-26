---
title: "Streaming LLM Responses in Spring Boot with SSE"
description: "Stream model output over SSE from Spring Boot and follow server cleanup after the browser disconnects."
summaryZh: "让 Spring Boot 通过 SSE 分段发送模型回复，观察浏览器断开后服务端如何结束处理。"
pubDate: 2026-11-24
updatedDate: "2026-12-26"
tags: ["Spring AI", "SSE", "WebFlux", "Spring Boot", "Java"]
featured: false
draft: false
---

A reply takes eight seconds to finish. Deliver the opening words as they arrive so the reader can start, and carry cancellation upstream when the tab closes. Both events belong in the design of a streaming endpoint.

This Spring Boot example turns Spring AI’s `Flux<String>` into Server-Sent Events (SSE). The browser needs to display each fragment and distinguish a completed answer from a dropped connection.

## The shape of the solution

The server keeps one HTTP response open. Each text fragment becomes an event. Fragments can span multiple tokens. Here are the opening events.

```text
data: Spring

data:  AI

data:  integration

data:  is
```

SSE is a good fit because it is one-way, text-based, and works through most proxies. If you need bidirectional traffic, use WebSocket instead.

## Dependencies

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-webflux</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.ai</groupId>
  <artifactId>spring-ai-starter-model-openai</artifactId>
</dependency>
```

`spring-boot-starter-webflux` brings Reactor. Do not add `spring-boot-starter-web` at the same time unless you intentionally want MVC; mixing both changes which stack auto-configures.

## ChatClient bean

```java
@Configuration
class ChatConfig {

  @Bean
  ChatClient chatClient(ChatModel chatModel) {
    return ChatClient.builder(chatModel).build();
  }
}
```

## Streaming controller

```java
import java.time.Duration;
import org.springframework.http.codec.ServerSentEvent;

@RestController
class ChatController {

  private final ChatClient chatClient;

  ChatController(ChatClient chatClient) {
    this.chatClient = chatClient;
  }

  @GetMapping(value = "/api/chat/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
  public Flux<ServerSentEvent<String>> stream(@RequestParam String q) {
    return chatClient.prompt()
        .system("You are a concise Java backend assistant.")
        .user(q)
        .stream()
        .content()
        .timeout(Duration.ofMinutes(2))
        .map(text -> ServerSentEvent.builder(text).build())
        .concatWithValues(ServerSentEvent.builder("ok").event("done").build());
  }
}
```

The `produces` setting selects SSE framing. Ordinary messages carry text fragments. The final `event: done` is appended only after normal upstream completion. This signals that delivery finished. Check the provider’s finish reason separately to detect a generation length limit.

Test it without a browser:

```bash
curl -N "http://localhost:8080/api/chat/stream?q=Explain+Spring+AI+in+one+paragraph"
```

`-N` disables curl's buffering. If the output appears all at once, the problem is usually a proxy or a buffering layer, not the model.

## Browser client

```html
<pre id="output"></pre>
<script>
  const output = document.getElementById('output');
  const source = new EventSource('/api/chat/stream?q=' + encodeURIComponent('What is RAG?'));

  source.onmessage = (event) => {
    output.textContent += event.data;
  };

  source.addEventListener("done", () => source.close());

  source.onerror = () => {
    source.close();
    output.textContent += '\n[answer interrupted]';
  };
</script>
```

`EventSource` can reconnect even after reading the response to the end. Close it on `done`. On an earlier disconnect, keep the partial text and mark it as interrupted. Test both cases and check that the browser never starts a second generation. Use public test questions here. For private prompts, use `fetch` with a POST body to keep them out of URL logs, read the stream and cancel with `AbortController`.

## If you must stay on Spring MVC

An existing Spring MVC application can keep the `Flux<ServerSentEvent<String>>` return type and `text/event-stream` mapping above. With Reactor available, Spring MVC adapts the multi-value stream to an asynchronous response. Let the framework manage the subscription.

The initial servlet thread can return while the application waits for more text. Actual response writes can still block. Spring MVC schedules them on an `AsyncTaskExecutor`. Test executor queue depth, concurrency limits and async timeouts with slow clients.

## The proxies that break streaming

The code can be correct and the stream can still arrive as one blob. Check these in order:

### Nginx

```nginx
location /api/chat/stream {
    proxy_pass http://app:8080;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_buffering off;
    proxy_cache off;
    proxy_read_timeout 300s;
}
```

`proxy_buffering off` disables response buffering at this proxy. The upstream application can also send `X-Accel-Buffering: no` when the proxy is configured to honor that header.

### Cloudflare

SSE works through Cloudflare, but make sure the response is not cached and the origin sends the correct `Content-Type`. If you see the whole answer arrive at once, test the origin directly first; do not debug the model until you have ruled out the edge.

### Spring

Do not wrap the `Flux` in a `ResponseEntity<String>`, a `Mono<String>`, or anything that collects the stream. Return the event stream and let the framework handle framing.

## Error handling and cancellation

- **Upstream error.** Keep the partial answer, mark it incomplete and omit `done`. Log the error category and request ID.
- **Client disconnect.** Verify that cancellation reaches the model client and check whether the provider actually stops generation.
- **Timeout.** In the controller above, `.timeout(Duration.ofMinutes(2))` between `.content()` and `.map(...)` limits the wait for the first fragment and the gaps between later fragments. A timeout ends the stream with an error and skips the `done` event. One fragment every minute would keep the stream alive indefinitely. Set a separate deadline and cancel generation when it expires to cap the total duration.

## What streaming does not fix

Streaming improves perceived latency, not total cost or answer quality. It also makes logging harder: you now need to assemble the final response if you want to store it. Decide up front whether you store partial output, final output, or both.

For a chat UI, stream. For a batch job or an API that returns JSON, do not add SSE just because it looks modern; a normal response is easier to test and operate.

## Next

The next step is usually tool calling: letting the model query your Spring services instead of guessing. That is the next article.

## Related

- [Add RAG to an existing Spring Boot app](/blog/spring-ai-rag-existing-spring-boot/)
- [Tool calling in Java](/blog/spring-ai-tool-calling-java/)
- [Spring AI vs LangChain4j](/blog/spring-ai-vs-langchain4j/)

## Reflections

The server says it sent the reply ages ago. The browser says it arrived ages ago. The cursor keeps blinking at me. I’d add a timestamp for the moment the first letter actually appears.

## A question to consider

The browser receives one chunk per second, but all three appear on screen together. Where would you take two timestamps to tell whether the page waited to update the text or the browser waited to paint it?
