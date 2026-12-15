---
title: "Trim a tool summary at a Unicode code-point boundary"
description: "Shorten the summary without slicing a smile in half. An emoji may occupy two Java chars. Count code points for this preview budget. A grapheme budget or model token budget requires a different counter."
pubDate: "2026-07-31"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
summaryZh: "截短摘要时，别把一个笑脸留成半张。订单备注含表情时，按 char 截断可能留下半个代理对。用码点计数限制预览；组合字形和模型 token 仍有各自的计数规则。"
---

> Series date 2026-07-31. Written and first posted on 12 December 2026.

A short preview ends next to an emoji. Java indexes strings in UTF-16 code units, so a raw substring boundary can split that character. Locate the code-point boundary before taking the prefix.

## Run the experiment

Save the example as `ToolTruncate.java` and run `java ToolTruncate.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class ToolTruncate {
  static String preview(String s, int cap) {
    if (cap < 0) throw new IllegalArgumentException();
    int n = Math.min(cap, s.codePointCount(0, s.length()));
    return s.substring(0, s.offsetByCodePoints(0, n));
  }

  public static void main(String[] args) {
    var actual1 = preview("A🌸B", 2);
    if (!Objects.equals(actual1, "A🌸")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = preview("abc", 0);
    if (!Objects.equals(actual2, "")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
A🌸

```

Convert the code-point limit to a UTF-16 offset before taking the substring. A zero budget yields an empty preview.

## Dated sources

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- 2026-07-28 · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

## Reflection

Repeat with an emoji carrying a skin-tone modifier. A product requiring whole visible symbols needs grapheme-cluster boundaries.

## A question to consider

Where should a token-based input limit be measured?
