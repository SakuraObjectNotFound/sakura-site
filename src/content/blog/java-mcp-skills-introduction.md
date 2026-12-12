---
title: "MCP, Skills, and Tool Calling for Java Developers"
description: "Follow an order lookup to understand MCP, agent skills, Java tool calling, and their permission boundaries."
summaryZh: "通过订单查询理解 MCP、Skill 和工具调用，并检查 Java 服务的权限边界。"
pubDate: 2026-12-10
updatedDate: "2026-12-12"
ai: {"kind": "guide", "topic": "connections"}
tags: ["Java", "MCP", "Agent Skills", "Spring AI"]
featured: false
draft: false
---

“Where is my order?” Follow that question from the chat box to the order service. Someone has to expose the lookup, the model has to request it, and the next support agent needs a repeatable way to handle the result. This one trip gives tool calling, MCP and a skill each a concrete job.

## Follow an order lookup

1. The user requests an order lookup and the application identifies the user.
2. The model produces a tool request using the available tool descriptions.
3. The application or MCP client sends the request to the tool provider.
4. The service validates parameters and authorization, then returns permitted fields.
5. The application gives the result to the model and records the required audit information.

The model proposes the request; the application or tool service performs the lookup. An order ID supplied by a user does not establish permission to view it.

## Tool calling and MCP

Tool calling is an interaction in which a model returns a tool name and arguments. A runtime executes the tool and sends the result back. Spring AI can expose Java methods as tools; start with the [Tool Calling tutorial](/blog/spring-ai-tool-calling-java/).

MCP specifies how hosts, clients, and servers exchange capabilities and context. A server can provide tools, resources, or prompt templates. A client discovers those capabilities, and an application can choose which tools to offer a model. Transport and authorization depend on the client, server, and protocol version. See the [MCP architecture](https://modelcontextprotocol.io/docs/learn/architecture).

Spring AI 1.0 provides MCP client starters, including standard input/output transport. Consult the [1.0 client documentation](https://docs.spring.io/spring-ai/reference/1.0/api/mcp/mcp-client-boot-starter-docs.html) for its configuration. Review the relevant documentation again when moving to 2.x because APIs and defaults may change.

## How a skill is organized

A skill commonly consists of a directory with a `SKILL.md` file containing YAML metadata and task instructions. It can also include scripts, references, and assets. Discovery and execution depend on the host product, so consult the documentation for your tool.

An order support skill might direct the agent to check identity, retrieve order status, ask for a missing order ID, and describe the next human support step. Keep secrets out of the skill. Authorization belongs in the service that provides access. The [Agent Skills specification](https://agentskills.io/specification) describes the file format.

## Run a small experiment

1. Create a read-only order service with synthetic data and return status and an estimated date.
2. Define clear tool parameters and response fields; verify identity and order ownership on the server.
3. Call the Java tool directly, then follow the official example for your version to connect a local MCP server.
4. Write a skill describing the support sequence and check whether your agent discovers it.
5. Examine unauthorized orders, invalid arguments, timeouts, and tool output containing malicious instructions.

Review external skill and server sources, execution permissions, network requests, and dependencies. Treat returned tool text as data. For refunds, deletion, and transfers, enforce authorization and confirmation on the server.
