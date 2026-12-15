---
title: "Render interleaved message parts in order"
description: "Text and tool results arrived interleaved. Resist the urge to sort by height. Text may refer to the image immediately following it. Render parts in sequence so collecting all text first does not move the image away from its caption."
pubDate: "2026-10-31"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
summaryZh: "文字和工具结果穿插到场，别按身高重新排队。文本、图片占位符和后续文字可能属于同一条消息。逐段渲染可以保留指代关系；先收集所有文本再附图会改变阅读顺序。"
---

> Series date 2026-10-31. Written and first posted on 12 December 2026.

A reply contains an introduction, an image reference and a caption. Concatenating all the text first moves the caption above its image. Render the parts in their recorded order so position keeps its meaning.

## Run the experiment

Save the example as `SessionPartOrder.java` and run `java SessionPartOrder.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class SessionPartOrder {
  static String render(List<String> parts) {
    return parts.stream()
        .map(p -> p.startsWith("img:") ? "[image]" : p)
        .collect(java.util.stream.Collectors.joining());
  }

  public static void main(String[] args) {
    var actual1 = render(List.of("See ", "img:1", " above"));
    if (!Objects.equals(actual1, "See [image] above"))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = render(List.of("ok"));
    if (!Objects.equals(actual2, "ok")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
See [image] above
ok
```

An image reference becomes a placeholder before the next part is consumed. Input order survives each transformation.

## Dated sources

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

Insert two images with separate captions. Verifying rendered order catches mismatches that text checks and image counts alone would miss.

## A question to consider

How can a failed image retain its place between captions?
