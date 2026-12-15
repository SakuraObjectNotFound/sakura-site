---
title: "通过不可变产物引用传递长文档"
description: "长文档来回搬太累，给它一个指得准的地址。子助手交回一份十万字草稿时，只把对象标识和修订号传给下一节点。读取时同时核对两者，避免重跑时静默拿到作者后改的版本。"
pubDate: "2026-12-10"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
---

> 系列编排日期为 2026-12-10，实际撰写并上线于 2026-12-12。

长报告写完以后，下一个步骤往往只需要知道去哪里读它。传递地址时也带上修订号，否则稍后重放同一次任务，读到的可能已经是编辑后的另一份报告。

## 运行实验

将示例保存为 `WorkflowArtifactRef.java`，用 JDK 17 执行 `java WorkflowArtifactRef.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class WorkflowArtifactRef {
  static boolean resolves(String key, long rev, String actualKey, long actualRev) {
    return key.equals(actualKey) && rev == actualRev;
  }

  public static void main(String[] args) {
    var actual1 = resolves("draft", 2, "draft", 2);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = resolves("draft", 2, "draft", 3);
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
true
false
```

相同 key 加相同修订号可以读取。仅改变实际修订号就会失败，使重放中的漂移可见。

## 参考资料

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

让一个后台进程更新相同 key 的文档。若对象存储本身不能按版本读取，引用里记录修订号也不足以重建旧结果。

## 思考

怎样证明恢复时使用的产物与当时审核的是同一份？
