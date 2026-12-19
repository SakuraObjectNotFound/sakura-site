---
title: "给会话摘要标明覆盖的消息范围"
description: "给它标个页码。摘要已经涵盖前十条事件。构造下一轮提示时只附上序号更大的原始事件，避免同一轮既以摘要出现又以原文重复。"
pubDate: "2026-10-27"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Chat Sessions"]
firstPublished: 2026-12-12
---

一份摘要已经讲到第十条消息，重新拼接上下文时若又从第十条抄一遍，模型会读到同一件事两次。给摘要附上覆盖到的序号，原文从下一条接上。

## Java 17 · `java SessionSummaryRange.java`

```java
import java.util.*;

public class SessionSummaryRange {
  static List<Integer> suffix(int watermark, List<Integer> ordered) {
    return ordered.stream().filter(i -> i > watermark).toList();
  }

  public static void main(String[] args) {
    var actual1 = suffix(10, List.of(9, 10, 11));
    if (!Objects.equals(actual1, List.of(11))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = suffix(10, List.of(10));
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**输出**

```text
[11]
[]
```

截止点 10 本身已被摘要覆盖，因此只保留 11。第二例没有原文尾部可以追加。

## 摘要写到第六条，中间却漏了第五条

旧摘要覆盖到第三条。新任务拿到了第四和第六条，想把水位推进到六。若更新成功，迟来的第五条还会进入下一轮上下文吗？比较最大编号和连续编号两种做法。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
var available = List.of(4, 6);
var complete = List.of(4, 5, 6, 7);
int through = 3;
for (int n : available) {
    if (n != through + 1) break;
    through = n;
}
System.out.println(suffix(Collections.max(available), complete));
System.out.println(through + " " + suffix(through, complete));
```

**新增输出**

```text
[7]
4 [5, 6, 7]
```

只记最大编号时，新消息列表只剩七，第五条会从摘要和原文两边一起消失。连续范围停在四，补读后五、六、七都能进入后续处理。代价是六需要再看一次，换来的是可以解释的覆盖范围。

生成摘要时只提交连续范围内的正文，摘要和覆盖终点一起保存。若后台允许编辑旧消息，再附上源数据修订号，防止晚到的摘要覆盖更新后的内容。

## 参考资料

- [用事件序号识别会话回放的缺口](/zh/blog/java-session-sequence/)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- 版本背景 · 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

在摘要生成期间再写入一条消息。摘要的截止序号应来自生成时读取的快照，否则下一次提示可能直接跳过新消息。

## 思考

重新生成摘要时，怎样验证覆盖区间连续？
