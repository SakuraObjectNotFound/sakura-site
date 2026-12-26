---
title: "A Java Developer’s Roadmap to AI Engineering"
description: "Extend a familiar Spring Boot endpoint with a model call, document retrieval and a tool that validates its inputs."
summaryZh: "从现有的 Spring Boot 接口出发，逐步加入模型调用、文档检索和带参数校验的工具。"
pubDate: 2026-12-10
updatedDate: "2026-12-27"
tags: ["Java", "AI Engineering", "Spring AI", "Learning"]
featured: false
draft: false
---
“Why can’t I find my order?”

The ticket has no order number. Tell the customer “I couldn’t find it” and they’ll assume you looked. What would you have looked up?

The four-week project uses a Spring Boot order endpoint you can run and test locally. If you have one, skip to the first stage. New to Java? Start with the [Java learning path](/learn/#java). You can try the ticket below in a browser even if you have no project yet.

## How many lookups separate a missing number from a missing order?

Copy the entire example and open the [Java scratchpad](/ai/lab/code/#scratch/java). If the editor contains your work, keep a separate copy first. Click in the editor, select all and paste. Leave the arguments blank and click Run. This program knows one fictitious order, A17. You need neither a database nor a model account.

```java
public class Main {
    static int queries = 0;

    static String lookup(String id) {
        queries++;
        return "A17".equals(id) ? "shipped" : "unknown order";
    }

    static String reply(String id) {
        if (id == null || id.trim().isEmpty()) return "missing orderId";
        return lookup(id);
    }

    public static void main(String[] args) {
        System.out.println(reply(null) + " | queries=" + queries);
        System.out.println(reply("A17") + " | queries=" + queries);
    }
}
```

Check the two lines in the console.

```text
missing orderId | queries=0
shipped | queries=1
```

Start with the two calls to `reply` in `main`. The first passes `null`, meaning the customer supplied no number. The program returns before it reaches `lookup`. The second passes A17 and gets a shipping status. Each time the program enters `lookup`, `queries++` adds one to the running count.

Change `reply(null)` in the first print statement to `reply("A71")` and run again. Notice the 7 and the 1 have traded places. The first line now reads `unknown order | queries=1` and the second brings the total to 2. This time you really did look.

Back in the project, save the original question as a test and leave the order number blank. In week one a coding assistant helps you read the implementation and add tests. Over the next three weeks you build a different assistant, the one that will handle this ticket. Ask it the same question after four weeks and see what it looks up first.

## Start with AI-assisted development

Trace the endpoint to the line that reads the order number and the line that queries the database. Give the coding assistant the relevant code and a sample request missing the number. Ask how far the request will get. Run it yourself and compare.

Set a rule for the exercise. A missing number should produce a response naming the missing field and zero database lookups. Have the assistant write a test for both before changing validation. Review the diff, including any generated SQL, external code and dependency changes. Run the project build and tests locally. Check that a valid order number still works too.

Use sanitized examples. Keep secrets and production database contents out of prompts. Do not include private user data without permission. Require human approval for writes to production.

## Build a Spring Boot question-answering endpoint

Build a Spring Boot endpoint to answer “What does this log mean?” Choose a provider and keep the API key in an environment variable or secret manager. Pass the question and a sanitised log to the model with Spring AI’s `ChatClient`. Check the response in your service before returning it. Consult the [documentation for your version](https://docs.spring.io/spring-ai/reference/1.0/api/chatclient.html) for starter dependencies and configuration.

Prepare ten sanitised failure cases. For each, write down what the evidence establishes, what is missing and what to check next. Start with last week’s test. If the log says “missing order number” and the answer says “this order does not exist”, mark it wrong. Last week’s test confirms that no lookup ran at all.

Now try a `NullPointerException` with just one stack frame. Look for the failing line and the variables whose values you still need. Supply the source and sanitised inputs and see whether the answer narrows the cause. Keep both inputs and the scoring criteria. Log the model version, latency, failure type and cost. Set limits on time, retries and spending.

## Add your own documents

“Missing order number” leaves your colleague with another question. “Where do I find it?” Write a one-page test guide naming the screen that shows the number. Split the guide into passages. Give each passage a vector, a list of numbers representing its content, and store it in an index that supports similarity searches. For each question, retrieve relevant passages the reader may access and send them to the model with their sources and the question. That is the form of retrieval-augmented generation (RAG) used here.

First check whether the instructions reached the model. Then check the passage cited in the answer. Remove the instructions, update the index and ask again. With no other evidence, the assistant should acknowledge the gap in the guide. An invented menu only wastes the reader’s time.

Start with [Spring AI and pgvector](/blog/spring-ai-rag-existing-spring-boot/), then read [evaluating retrieval and answers](/blog/evaluate-rag-retrieval-and-answers/).

## Give the model a controlled tool

Supply an order number and ask “Has it shipped?” Even a detailed manual has no record of what happened in the warehouse today. Connect a read-only Java lookup method. The model proposes a request in an agreed format. The application gets the account from the login session and checks permission before returning an order status to the model.

Change the status on the test order and leave the guide alone. Ask again. Compare the answer with the tool result and access log. Try a timeout too. Does an old status sneak back into the reply? Leave writes for later, with confirmation, protection against duplicate execution and auditing. See the [Tool Calling tutorial](/blog/spring-ai-tool-calling-java/).

Run the read-only path locally and mark where it checks permission. If you later need an external tool or data source, look at MCP, a protocol for connecting them. To reuse the review procedure with an agent, package the instructions and sample inputs as a skill.

## A four-week practice plan

| Week | Keep these for the next run |
| --- | --- |
| One | Original request, coding prompt, diff and verification commands |
| Two | Ten inputs and scoring criteria, with timing, failure and cost records |
| Three | Passages actually supplied to the model and replies with and without the instructions |
| Four | Both lookups before and after the status change, plus access-denied and timeout records |

Keep a runnable version each week. In the README, explain how to start it, which case still fails and what to investigate next. Finally, hand your colleague the original ticket. If they ask how you know the missing-number test made no database call, show them the test from week one.

## References

- [Spring AI 1.0 ChatClient](https://docs.spring.io/spring-ai/reference/1.0/api/chatclient.html)
- [MCP architecture](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/docs/learn/architecture.mdx)
- [Agent Skills specification](https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx)

## Reflections

I’d keep the week-one ticket all the way through week four. “I can’t find my order.” The number field is blank. If the assistant fills it in as soon as it learns to use a tool, I have a small request. Show me the digits in that sentence.

## A question to consider

A colleague supplies the number, but the order belongs to a different account from the one signed in. Can you still explain the lookup steps in the manual? Should you show the tracking details? Try writing a one-sentence reply.
