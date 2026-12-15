---
title: "Preview a proposed shopping-list change"
description: "The assistant calls it a tiny edit. Put the two lists side by side. Removing one carton of milk should leave the other carton in the basket. Work on a copy to keep the live list intact until confirmation."
pubDate: "2026-07-23"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Tool Calling"]
summaryZh: "助手说只改了一点点。把前后两张清单摊开看。用户想去掉一份牛奶。预览应复制原清单、只删除一次，再把差异交给用户，避免确认按钮出现前就改动购物车。"
---

> Series date 2026-07-23. Written and first posted on 12 December 2026.

A model suggests removing one item from a shopping list. While the confirmation screen is open, the reader needs to inspect the proposed change and still be able to cancel. Apply it to a copy first.

## Run the experiment

Save the example as `ToolPreview.java` and run `java ToolPreview.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class ToolPreview {
  static List<String> preview(List<String> basket, String item) {
    var copy = new ArrayList<>(basket);
    copy.remove(item);
    return List.copyOf(copy);
  }

  public static void main(String[] args) {
    var actual1 = preview(List.of("milk", "milk"), "milk");
    if (!Objects.equals(actual1, List.of("milk"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = preview(List.of("tea"), "milk");
    if (!Objects.equals(actual2, List.of("tea"))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[milk]
[tea]
```

Removing by object deletes the first matching carton only. The tea-only copy has nothing to remove.

## Two matching items and one removal

A basket contains plain tea and sweet tea. Both display as tea. The user wants to remove the second cup. Preview the change with names alone and then with distinct line IDs.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var names = List.of("tea","cake","tea");
var lines = List.of("tea#1","cake#2","tea#3");
System.out.println(preview(names, "tea"));
System.out.println(preview(lines, "tea#3"));
System.out.println(preview(lines, "tea#9").equals(lines));
System.out.println(lines);
```

**Additional output**

```text
[cake, tea]
[tea#1, cake#2]
true
[tea#1, cake#2, tea#3]
```

Removal by name drops the first match and leaves cake in front. A line ID preserves the first cup. The third result shows how a missing target silently yields an unchanged preview. The final print confirms that previewing left the source intact.

Show the removed line, options and quantity. Explicitly flag a missing target. At submission compare the current basket revision with the preview revision and show a new diff if the contents changed.

## Dated sources

- [Bind tool approval to the proposed arguments](/blog/java-session-approval/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## Reflection

Print the original basket after preview, then close the confirmation page. A preview should be safe to discard.

## A question to consider

Which inventory version did the user approve if stock changed after preview?
