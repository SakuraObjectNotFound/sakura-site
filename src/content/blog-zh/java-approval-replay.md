---
title: "同一张退款单开了两个标签页，哪次确认有效"
description: "用订单、金额、版本号与有效期复盘并发确认和中断恢复。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Chat Sessions"]
draft: false
---
退款单的第七版写着 500 分。左边的标签页点了确认，右边的标签页把金额改成 800 分。偏巧左边转了半天，连张回执也没拿到。现在该让谁再点一次？

先在纸上记下退款单号。左边这次确认叫 A，右边那次改价叫 B。两边读到的都是第七版，约定写入时必须仍是自己读到的版本，写成功一次就推进一版。

| 把数据重置到第七版再试 | 先写入的结果 | 后到的请求 |
| --- | --- | --- |
| A 先到，回执丢失 | 第八版记录了 500 分的确认 | B 带着第七版改价，发生冲突 |
| B 先到 | 第八版的金额是 800 分 | A 对第七版的确认不能套用到新金额 |

第一行最容易出错。左边重发 A 时，先按操作编号查已保存的结果。只查当前版本，会把一次已经成功的确认误报成冲突。第二行里，就算顺手把 A 的版本号填成八，用户也没点头同意过 800 分。

“这个预览还能不能用”和“上次点了以后办成没有”得分开查。下面先用一个集合记下用过的预览，再换一段程序试试只刷新版本号会放过什么。实际办退款时，确认结果和退款单的改动要一起保存，否则单子已经改了，重查 A 却可能查不到。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后先在 `java-session-approval` 目录运行 `java SessionApproval.java`，把结果和 `expected.txt` 比对。后面的对话分支实验在 `java-session-branch` 里运行 `java SessionBranch.java`。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-session-approval"></span>

## 同一笔确认，连点两次会怎样

预览页写着订单 O17、金额 500 分。用户确认后界面没立刻响应，又点了一次。两次参数都完全一致，原来的比较函数都会通过。试着只模拟确认记录的状态变化，全程不调用外部工具。

```java
long deadline = 30;
var used = new HashSet<String>();
for (long now : new long[]{29,29,30}) {
    boolean same = matches("O17", 500);
    boolean fresh = now < deadline;
    boolean first = same && fresh && used.add("preview-7");
    System.out.println(same + " " + fresh + " " + first);
}
```

**完整程序输出的第 3 至 5 行**

```text
true true true
true true false
true false false
```

前两次点击都在第 29 秒。第一次把 `preview-7` 放进集合，`add` 返回 `true`。再放一次，里面已经有了，`add` 返回 `false`。第三次是第 30 秒，`now < deadline` 已经不成立，程序连 `add` 都没调用。最后一列的两个 `false` 原来各有缘故。

这个集合只演示单进程顺序执行。真正的服务还要核对操作者与操作类型，并原子记录请求状态。遇到结果未知的超时，先查原请求进度，再决定怎样回复用户。

完整示例 · `java-session-approval/SessionApproval.java`

再回到退款单。假设 A 成功后，右页重新读取第八版，允许另起一笔改价并保存。左页按 A 的编号补出 500 分的确认回执，右页显示 800 分待确认。假如左右两边都只写“已确认”，用户拿到的是哪笔金额的承诺？

退款单先放在这儿。下面换成两个人同时编辑一段对话，只沿用刚才的版本判断。

<span id="case-java-session-optimistic"></span>

## 刷新版本号以后，能直接重发旧消息吗

两个标签页都读到了第七版。甲改了收货城市，乙还在回答旧城市的配送时间。让甲先落笔，再让乙沿用旧版本提交，最后模拟一次只刷新版本号的重试。

```java
var revision = new AtomicInteger(7);
int a = revision.get(), b = revision.get();
System.out.println(append(revision, a));
System.out.println(append(revision, b));
int refreshed = revision.get();
System.out.println(refreshed + " " + append(revision, refreshed));
System.out.println(revision.get());
```

**完整程序输出的第 3 至 6 行**

```text
true
false
8 true
9
```

第一次提交把版本推进到八，第二次仍期待七，更新失败。刷新后乙技术上能写进第九版，配送时间却可能仍指向旧城市。版本比较只能发现期间有人改过数据，无法判断旧答案是否仍适用。

冲突时读取新增消息，核对旧回答依赖的城市、商品和用户问题。依赖变化就重算或开分支。真实存储还要让消息写入和版本递增作为一次操作完成。

完整示例 · `java-session-optimistic/SessionOptimistic.java`

<span id="case-java-session-expiry"></span>

## 回答开始时还有效，发出时已经过期

临时记忆在第 100 秒到期。请求第 98 秒进入，第 99 秒开始生成，第 101 秒才准备发送。团队如果分别选择请求开始和输出时刻作为检查点，同一轮会得到怎样的决定？

```java
long expires = 100, arrival = 98;
boolean admitted = live(expires, arrival);
for (long event : new long[]{99,100,101}) {
    boolean deliver = admitted && live(expires, event);
    System.out.println(event + " " + admitted + " " + deliver);
}
```

**完整程序输出的第 3 至 5 行**

```text
99 true true
100 true false
101 true false
```

第二列把请求开始时的判断一直带到最后。第三列在每个事件上重算，恰好第 100 秒就停止放行。若到期意味着不能再展示相关信息，光在读取记忆时检查一次，覆盖不了排队与生成花掉的时间。

先明确到期约束的是读取、展示还是两者。需要持续有效的场景还要考虑流式输出，已发出的片段无法追回。测试时直接传入事件时间，不必真的等一百秒。

完整示例 · `java-session-expiry/SessionExpiry.java`

<span id="case-java-session-branch"></span>

## 改写第二轮后，旧回答该去哪儿

用户先选城市，再问交通，最后问车费。现在把第二轮改成步行路线。让新分支从同一座城市出发，观察旧车费和刚刚改写的路线会不会互相污染。

```java
import java.util.*;

public class SessionBranch {
  static List<String> prefix(List<String> turns, int editedIndex) {
    return List.copyOf(turns.subList(0, editedIndex));
  }

  public static void main(String[] args) {
    var actual1 = prefix(List.of("a", "b", "c"), 1);
    if (!Objects.equals(actual1, List.of("a"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = prefix(List.of("a"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    var history = new ArrayList<>(List.of("city","bus","fare"));
    var fork = new ArrayList<>(prefix(history, 1));
    fork.add("walk");
    System.out.println(history);
    System.out.println(fork);
    history.remove(2);
    System.out.println(fork);
    System.out.println(prefix(history, 0));
  }
}
```

```text
[a]
[]
[city, bus, fare]
[city, walk]
[city, walk]
[]
```

下标一那轮会被替换，所以前缀只复制下标零。旧车费依赖公交问题，沿用它会让步行路线莫名其妙需要买票。删除旧分支末尾也不改变新分支。编辑第一轮时，合理的前缀就是空列表。

字符串不可变让这个例子容易成立。若消息包含可变附件列表，还要复制内部数据或引用不可变版本。摘要也要回到分叉点，避免旧路线从摘要里绕回来。

完整示例 · `java-session-branch/SessionBranch.java`

<span id="case-java-session-resume"></span>

## 重连时看到“运行中”，还要等多久

浏览器重新连上，数据库里还写着“运行中”。任务隔一阵报一次平安，这条消息叫心跳。现在是第 120 秒。上次心跳若在第 118 秒，接回原来的任务（`attach`）。若停在第 100 秒，已经超过示例给的 15 秒，先问问进度（`inspect`）。

```java
long now = 120, grace = 15;
for (String status : List.of("running", "complete", "failed")) {
    for (long last : new long[]{118,100}) {
        String action = resume(status);
        if (action.equals("attach") && now - last > grace) action = "inspect";
        System.out.println(status + " " + (now - last) + " " + action);
    }
}
```

**完整程序输出的第 3 至 8 行**

```text
running 2 attach
running 20 inspect
complete 2 replay
complete 20 replay
failed 2 show-error
failed 20 show-error
```

只有运行中的旧心跳触发额外检查。完成状态已经给出了可回放的结论，失败状态也有明确去向。二十秒的沉默可能来自连接暂停或计算过慢，单凭沉默就重新生成会留下两个并行答案。

用同一轮次编号查询最后事件、生成任务状态和已保存的结束标记。观察期限要结合心跳间隔和延迟分布选取，示例里的十五秒只用于分开两个测试点。

完整示例 · `java-session-resume/SessionResume.java`

## 参考资料

- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)
- [Java 17 · JLS 14.11](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.11)

## 读后有感

左边五块，右边八块，偏偏是同一张退款单。劳驾，把金额印在“已确认”旁边，省得我隔着两个标签页对口供。

## 思考

A 确认了 500 分，回执丢了。右页另存 800 分，后来又改回 500 分，等着确认。左页这时重发 A。两边金额一样，能共用一个“已确认”吗？请给两个标签页各写一行状态。
