---
title: "用事件序号识别会话回放的缺口"
description: "第一、二、四条消息都在，第三条去哪儿了？发出的消息有连续序号。重连时从上次确认的位置开始，只要序号跳跃就暂停拼接，向持久化日志补读缺失段。"
pubDate: "2026-10-25"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-25，实际撰写并上线于 2026-12-12。

屏幕最后显示到第 3 条事件。重连后收到 4，下一条却是 6。此时最有用的信息是缺少 5，知道它的编号，客户端就能向服务端要求补回确定的一段。

## 运行实验

将示例保存为 `SessionSequence.java`，用 JDK 17 执行 `java SessionSequence.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionSequence {
  static int gap(int last, List<Integer> seq) {
    for (int value : seq) {
      if (value != last + 1) return last + 1;
      last = value;
    }
    return -1;
  }

  public static void main(String[] args) {
    var actual1 = gap(3, List.of(4, 6));
    if (!Objects.equals(actual1, 5)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = gap(3, List.of(4, 5));
    if (!Objects.equals(actual2, -1)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
5
-1
```

从上次序号 3 开始，4 合法；随后直接出现 6，所以应补序号 5。连续序列返回无缺口标记。

## 序号报警之后，先区分重复和缺失

客户端已经显示到第十号事件。重连后，服务端有时从十号再发一次，有时直接发十二号。两种情况都会触发顺序检查，哪一种还能继续把文字显示给用户？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (var stream : List.of(List.of(10,11,12), List.of(12,13), List.of(11,11,12))) {
    int last = 10;
    for (int n : stream) {
        if (n <= last) continue;
        if (n != last + 1) break;
        last = n;
    }
    System.out.println(gap(10, stream) + " " + last);
}
```

**新增输出**

```text
11 12
11 10
12 12
```

第一列是严格检查期待的编号，第二列是忽略已确认重发后连续收到的位置。前两组都期待十一，第一组却能走到十二，第二组只能停在十。第三组演示了同一批中间的重发。

这里只在同一轮次、同号内容保证相同时跳过重发。若同号正文发生变化，记录冲突并拉取快照。真有缺口时保留连续前缀，把后续片段暂存到补读成功。

## 参考资料

- [给会话摘要标明覆盖的消息范围](/zh/blog/java-session-summary-range/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

分别送入重复事件和真正的缺口。此处把非连续都作为暂停信号，生产实现可以依据事件 ID 单独消化已确认的重送。

## 思考

补读失败时，应向读者显示哪些已经确认的文字？
