---
title: "聊天记录少了一轮，怎样找回模型当时看到的上下文"
description: "沿着消息角色、部件顺序和摘要边界，重建一次带附件的提问。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Chat Sessions", "AI News", "langchain4j"]
draft: false
---
客服接到一句“按右边报价”。翻聊天记录，第五条明明有张图，可模型收到的那份历史里只有文字。该重新传图，还是先查一遍摘要？

拿四张纸条排一次。旧摘要已经写完前三条，把接下来的消息按原顺序摆好。

| 消息编号 | 原始内容 |
| --- | --- |
| 4 | 这次只做估价 |
| 5 | 一张左右各列一个价格的图片 |
| 6 | 左边是旧价，按右边报价 |
| 7 | 运费也算上 |

送给模型的历史分两截。前面几条合写成一段摘要，后面的保留原话和附件。摘要旁边还得记一笔“写到第几条”，程序接着这个号往后读。

这回写摘要的程序只拿到 4 和 6。第 5 条的图晚一步才来。把纸条 5 暂时翻过去，在摘要旁写个 6。再翻回来，照规矩从 6 往后读。那张图还好端端躺在桌上，已经轮不到它进这次对话了。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后先进入 `java-session-summary-range`，运行 `java SessionSummaryRange.java`，把结果和 `expected.txt` 比对。查回答来源时，再到 `java-session-roles` 运行 `java SessionRoles.java`。标了“完整示例”的六节可以直接查包。两条开场白并发到达的场景需要接入自己的会话存储，单线程样例无法验证并发结果。

<span id="case-java-session-summary-range"></span>

## 摘要写到第六条，中间却漏了第五条

`available` 记下写摘要时拿到的两条。等到要发给模型时，`complete` 里四条都齐了。`suffix` 只取指定编号之后的消息。试着把那个编号从见过的最大值改成连续写完的最后一条。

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

**完整程序输出的第 3 至 4 行**

```text
[7]
4 [5, 6, 7]
```

第一行的 `[7]` 是接在摘要后面的原话。第 5 条既没写进摘要，这回也没带上原图。第二行停在 4，代价是第 6 条得再读一次。还得翻开摘要核对“只做估价”这几个字。若 5 已在清单里，图却打不开，就得另查附件。

生成摘要时只提交连续范围内的正文，摘要和覆盖终点一起保存。若后台允许编辑旧消息，再附上源数据修订号，防止晚到的摘要覆盖更新后的内容。

完整示例 · `java-session-summary-range/SessionSummaryRange.java`

<span id="case-java-session-sequence"></span>

## 序号报警之后，先区分重复和缺失

客户端已经显示到第十号事件。重连后，服务端有时从十号再发一次，有时直接发十二号。两种情况都会触发顺序检查，哪一种还能继续把文字显示给用户？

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

**完整程序输出的第 3 至 5 行**

```text
11 12
11 10
12 12
```

第一列是发现不合顺序时原本在等的号，第二列是跳过重复后实际能显示到的号。收到 `10,11,12` 时，等的是 11，跳过重发的 10 就能接到 12。收到 `12,13` 时也在等 11，这回它真没来，只能停在 10。末组 `11,11,12` 把 11 发了两次，第二个 11 到时已经在等 12 了。

这里只在同一轮次、同号内容保证相同时跳过重发。若同号正文发生变化，记录冲突并拉取快照。真有缺口时保留连续前缀，把后续片段暂存到补读成功。

完整示例 · `java-session-sequence/SessionSequence.java`

<span id="case-java-session-part-order"></span>

## 第二张图加载失败，图注还跟得上吗

一条消息先给原图，再给局部放大图，最后一句请读者比较两者。网络先返回第二张图的错误，第一张稍后才到。试着把资源状态和内容顺序分开处理。

```java
var parts = List.of("Original ", "img:a", " Detail ", "img:b", " Compare.");
var state = new LinkedHashMap<String,String>();
state.put("img:b", "[detail unavailable]");
state.put("img:a", "[original ready]");
System.out.println(render(parts));
System.out.println(render(parts.stream().map(p -> state.getOrDefault(p, p)).toList()));
```

**完整程序输出的第 3 至 4 行**

```text
Original [image] Detail [image] Compare.
Original [original ready] Detail [detail unavailable] Compare.
```

第一行保留两个位置，却分不出哪个加载失败。第二行始终遍历原消息，用资源编号查最新状态。虽然 b 比 a 先完成，原图仍跟在第一段文字后，读者也知道缺的是局部放大图。

重试时只更新失败位置，给缺图留一段可读说明。若同一资源在一条消息里出现两次，让两个位置各自保存图注，加载状态则可以共享。

完整示例 · `java-session-part-order/SessionPartOrder.java`

<span id="case-java-session-turn-window"></span>

## 最近三轮，为什么只装得下最后一轮

聊天窗口想保留最近三轮，另外给历史消息留了十个词元单位。三轮开销依次为二、九、三。先从后往前保留连续对话，再把最后一轮换成一份超长附件摘要。

```java
var turns = List.of("first", "middle", "last");
for (int[] costs : new int[][]{{2,9,3}, {2,9,11}, {2,7,3}}) {
    int left = 10, keep = 0;
    for (int j = costs.length - 1; j >= 0 && costs[j] <= left; j--) {
        left -= costs[j];
        keep++;
    }
    System.out.println(tail(turns, keep) + " " + left);
}
```

**完整程序输出的第 3 至 5 行**

```text
[last] 7
[] 10
[middle, last] 0
```

第一组还剩七个单位，足以装下第一轮，但跳过中间一轮可能丢掉最后一轮所指的对象。第二组连末轮也放不下，空列表是提醒上层处理的信号。第三组刚好把两轮完整装入。

当前用户问题应提前单独留出空间。若上一轮超长，先尝试保留必要结论和来源，再重算整条请求。仍然超限时提示用户缩小附件或问题范围。

完整示例 · `java-session-turn-window/SessionTurnWindow.java`

<span id="case-java-session-roles"></span>

## 给回答留来源，把调试细节留在后台

一笔查询产生用户问题、调试行、工具结果和最终答复。读者希望点开公开说明核对答案。我们给最终答复单独关联一个可公开的来源标识，观察渲染时哪些记录会留下来。

```java
import java.util.*;

public class SessionRoles {
  static String visible(String kind, String body) {
    return Set.of("user.text", "assistant.text").contains(kind) ? body : "";
  }

  public static void main(String[] args) {
    var actual1 = visible("assistant.text", "Done");
    if (!Objects.equals(actual1, "Done")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = visible("tool.debug", "details");
    if (!Objects.equals(actual2, "")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    record Event(String id, String kind, String text) {}
    var source = Map.of("m4", "guide-2");
    for (var e : List.of(new Event("m1","user.text","When?"),
                         new Event("m2","tool.debug","trace"),
                         new Event("m3","tool.result","raw row"),
                         new Event("m4","assistant.text","Friday"))) {
        String body = visible(e.kind(), e.text());
        if (body.isEmpty()) continue;
        String ref = source.get(e.id());
        System.out.println(body + (ref == null ? "" : " [" + ref + "]"));
    }
  }
}
```

```text
Done

When?
Friday [guide-2]
```

第二、三条事件在拼接来源之前就退出了渲染。第四条使用自己的消息编号查到公开说明。这样即使中间又多一次工具调用，引用仍跟着对应回答走，靠数组下标配对则可能发生错位。

来源表也需要按读者权限筛选。导出对话时复用同一份公开视图，并用一条夹在正文中的调试事件测试，确认导出文件与页面展示一致。

完整示例 · `java-session-roles/SessionRoles.java`

<span id="case-java-session-attachments"></span>

## 压缩包能上传，展开后装得下吗

两张会话附件传输时各占四个单位，解码后各占九个。网关允许十个单位，处理器只留十六个。再加一个接近整数上界的组合，看看先求和再比较有什么隐患。

```java
var wire = List.of(4L, 4L);
var decoded = List.of(9L, 9L);
System.out.println(fits(wire, 10));
System.out.println(fits(decoded, 16));
var huge = List.of(Long.MAX_VALUE, 1L);
long total = huge.get(0) + huge.get(1);
System.out.println((total <= 16) + " " + fits(huge, 16));
```

**完整程序输出的第 3 至 5 行**

```text
true
false
true false
```

上传总量八符合限制，解码后的十八超过预算。最后两个数相加超出长整数范围，回绕成负数，直接和十六比较竟然能过。原函数每次只从剩余额度中扣掉已经确认放得下的量。

实际处理时分开限制传输字节、解码后的像素或字节，以及同时处理的附件数。若解码后大小事先未知，边读取边累计并在超过限制时停止。

完整示例 · `java-session-attachments/SessionAttachments.java`

<span id="case-release-lab-chat-memory-first-turn"></span>

## 同一个会话同时收到两条开场白

LangChain4j 1.15.1 的发布记录列出 ChatMemoryService.getOrCreateChatMemory 的并发修复。第一次创建会话时，两条消息可能同时抵达。 [langchain4j/langchain4j 1.15.1 · 2026-05-28](https://github.com/langchain4j/langchain4j/releases/tag/1.15.1)

### 让两条首消息一起到达

用空的测试存储和固定会话编号，给内存工厂加一个创建计数器。两个任务准备就绪后，从同一个起跑信号放行，一起请求该编号。在工厂记录请求的编号和返回实例，再用不同编号做对照。先验证同一编号的创建行为，消息追加次序则另设测试并写清自己对并发写入的约定。

## 参考资料

- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)
- [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Java 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)

## 读后有感

“按右边报价”离开那张图，就像一张写着“老地方见”的便条。图补回来了，我还得往前翻一张。第 4 条说的“只做估价”要是丢了，这趟会面怕是要当场签合同了。

## 思考

摘要写到第 4 条，原始记录按顺序取回了 5、5、6、7。两个 5 是同一张图的重复投递。把纸条摆给模型之前，哪一张可以拿掉？还得在摘要里找到哪句话，才知道这次报价能办到哪一步？
