---
title: "A Java Developer’s Roadmap to AI Engineering"
description: "Extend a familiar Spring Boot endpoint with a model call, document retrieval and a tool that validates its inputs."
summaryZh: "从现有的 Spring Boot 接口出发，逐步加入模型调用、文档检索和带参数校验的工具。"
pubDate: 2026-12-10
updatedDate: "2026-12-26"
tags: ["Java", "AI Engineering", "Spring AI", "Learning"]
featured: false
draft: false
---
Pick a Java order endpoint you can run yourself. Four weeks from now, ask a colleague to try “Why can’t I find my order?” Keep the ticket, the answer and the evidence you can show for it. That’s the deliverable for this exercise.

In week one, write a test for a missing order number. In week two, use sanitized exception logs to practice explaining failures. Include the missing order number among your ten test cases. Add a page of lookup instructions the assistant can cite in week three. In week four, connect a read-only tool so the assistant can look up an order when authorized and ask for missing information when needed.

Replay old inputs after each addition. A manual can show where to enter an order number. It can’t establish that a particular customer’s order has shipped.

## Start with AI-assisted development

Choose a small change, such as validating input on an existing order endpoint. Give the coding assistant the requirement, relevant files, constraints, and acceptance criteria. Ask it to explain the existing code, propose a change, and list verification steps. Review the diff and run the relevant build and tests yourself. Check generated SQL, dependencies, and external code before accepting them.

Use sanitized examples. Keep secrets and production database contents out of prompts. Do not include private user data without permission. Require human approval for writes to production.

## Build a Spring Boot question-answering endpoint

Select a model provider and store its key in environment variables or a secret manager. Use Spring AI `ChatClient` to send a question and return an answer. Record latency, failure type, model version, and cost. Set timeouts and retry limits. Starter dependencies and configuration vary across releases; use the [documentation for your version](https://docs.spring.io/spring-ai/reference/1.0/api/chatclient.html).

Try an endpoint that explains Java exceptions. Prepare ten sanitized logs and expected points. Check whether each answer identifies a plausible cause, proposes diagnostic steps, and states uncertainty. Validate the response in your service: models can produce convincing errors.

For example, show a `NullPointerException` with one stack frame and no message. A useful answer locates the failure and identifies the missing values needed to diagnose it. It should avoid guessing which reference was null. Then supply the matching source and sanitized inputs. Check whether the answer narrows the cause and keep both inputs with the scoring criteria.

## Add your own documents

Retrieval-augmented generation splits documents into chunks, indexes their vectors, and retrieves relevant passages for a question. Preserve source and permission information on each chunk. Show citations and define what happens when retrieval finds no useful evidence. Measure retrieval quality before scoring the final response.

Start with [Spring AI and pgvector](/blog/spring-ai-rag-existing-spring-boot/), then read [evaluating retrieval and answers](/blog/evaluate-rag-retrieval-and-answers/).

## Give the model a controlled tool

Tool calling lets a model propose a structured request; your application executes the corresponding Java method. Start with a read-only order lookup. Use the authenticated identity to restrict the query on the server and return status only for an authorized order. Add confirmation, idempotency, and audit records before exposing a write. See the [Tool Calling tutorial](/blog/spring-ai-tool-calling-java/).

MCP defines a protocol for connecting applications to tools and context. A skill packages task instructions and optional resources for an agent. Draw the permission boundary for each component, then connect a small local read-only tool.

## A four-week practice plan

1. Week one: use an assistant for a small change in a Java project; keep the prompt, diff, and verification record.
2. Week two: build a model endpoint, record latency, failures, and cost, and prepare ten evaluation examples.
3. Week three: add document retrieval and check source attribution and unanswered questions.
4. Week four: add a read-only tool and review authorization, error handling, and audit logs.

Each week, produce a runnable project, a README, failure examples, and a list of improvements. In an interview or portfolio, explain the design choice, evaluation results, and remaining limitations.

## References

- [Spring AI 1.0 ChatClient](https://docs.spring.io/spring-ai/reference/1.0/api/chatclient.html)
- [MCP architecture](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/docs/learn/architecture.mdx)
- [Agent Skills specification](https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx)

## Reflections

I’d keep the week-one ticket all the way through week four. “I can’t find my order.” The number field is blank. If the assistant fills it in as soon as it learns to use a tool, I have a small request. Show me the digits in that sentence.

## A question to consider

A colleague supplies the number, but the order belongs to a different account from the one signed in. Can you still explain the lookup steps in the manual? Should you show the tracking details? Try writing a one-sentence reply.
