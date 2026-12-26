---
title: "工单该交给谁？给自动分派留一条人工通道"
description: "从允许的标签到分数差和升级条件，用一张混合诉求的工单考验分派规则。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Structured Output", "Decision Models"]
draft: false
---

“已经扣款，仍显示未支付，请别再扣一次。”

只把这张工单判三次，结果是支付、支付、退款。支付组拿了两票。现在盖住原话，只把“支付”两个字交给接单的人。他还看得出顾客在担心什么吗？

再送一张删掉最后半句的工单，两张都可能进支付组。第一张要把顾客明确说过的限制另记下来，转交时跟着走。第二张没有这句话，也得另查授权记录才能判断能否再次扣款。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-ticket-label`，运行 `java TicketLabel.java`，把结果和 `expected.txt` 比对。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-ticket-label"></span>

## 新增退款队列，先回放哪些旧工单

分类器准备把退款从人工复核箱里分出来。旧记录里有大小写混用的退款标签、含糊的退货请求和一次空输出。只看旧队列名会把它们全混在一起。用保留的标签试跑新规则。

```java
import java.util.*;

public class TicketLabel {
  static String label(String raw) {
    String s = raw.strip().toLowerCase(Locale.ROOT);
    return Set.of("shipping", "billing").contains(s) ? s : "review";
  }

  public static void main(String[] args) {
    var actual1 = label(" Shipping ");
    if (!Objects.equals(actual1, "shipping")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = label("refund");
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    for (String raw : List.of(" Refund ", "refund", "return", "", "billing")) {
        String normalized = raw.strip().toLowerCase(Locale.ROOT);
        String old = label(raw);
        String proposed = normalized.equals("refund") ? "refund" : old;
        if (!old.equals(proposed)) System.out.println("[" + raw + "] " + old + " -> " + proposed);
    }
  }
}
```

```text
shipping
review
[ Refund ] review -> refund
[refund] review -> refund
```

只有两条记录改变去向，它们在去除首尾空格和统一大小写后都精确命中退款。退货可能要求换货，空输出也没有指向任何业务。若只保存了旧的复核结果，事后就不能还原这两条候选。

先在有权限查看的历史样本上统计变更方向，再人工抽查新队列的误分。已完结的工单保留当时的决定和规则版本，回放结果单列展示。

完整示例 · `java-ticket-label/TicketLabel.java`

<span id="case-java-decision-enum"></span>

## 把陌生标签留在复核记录里

上一节的 `Refund` 是单词，约好不分大小写。这次接口换成单字母代码，只准去掉两头的空格。`B` 和 ` B ` 都指账单，遇见小写的 `d` 却不能自作主张改成大写。复核箱突然堆满工单，得看看哪种陌生代码来得多。

```java
var unknown = new java.util.TreeMap<String, Integer>();
for (String raw : new String[]{"B", " B ", "d", "R", "R", ""}) {
    String key = raw.strip();
    if (route(key).equals("REVIEW")) {
        unknown.merge(key.isEmpty() ? "(empty)" : key, 1, Integer::sum);
    }
}
System.out.println(unknown);
```

**完整程序输出的第 3 行**

```text
{(empty)=1, R=2, d=1}
```

约定允许去除首尾空格后，两个账单代码都能通过。小写字母仍按未知处理，保留大小写差异有助于追查输出格式。两次出现的 R 值得回看样本，还得查清它在原始请求中指什么。

只对短小的枚举候选计数，长文本归入异常类型，避免原文进入报表。核对新旧契约后再决定是兼容别名还是增加队列，同时保留默认复核分支。

完整示例 · `java-decision-enum/DecisionEnum.java`

<span id="case-java-decision-rubric"></span>

## 总分相同，验收结果刚好相反

试评一条“如何修改地址”的回答。甲只给出入口，文字很顺。乙给出入口、保存和生效条件，句子有点长。假设两条都没有事实错误，完整性和清晰度加起来都得四分。

```java
record Grade(boolean fact, int coverage, int clarity) {}
for (Grade g : List.of(new Grade(true,1,3), new Grade(true,2,2),
                       new Grade(false,3,3), new Grade(true,4,3))) {
    boolean ok = pass(g.fact(), g.coverage(), g.clarity());
    System.out.println((g.coverage() + g.clarity()) + " " + ok);
}
```

**完整程序输出的第 3 至 6 行**

```text
4 false
4 true
6 false
7 false
```

第一条的清晰度补不上缺掉的步骤，第二条刚好两项达标。第三条拿了六分却含错误事实。末行的七分超出了量表范围，应该退回评分环节。只看总分，很难区分步骤缺失、事实错误和评分越界。

校准时让两位审阅者先各自给同一批回答打分，挑出一分和两分之间的分歧。把“是否说明保存后何时生效”这样的可观察条件写进评分说明再重评。

完整示例 · `java-decision-rubric/DecisionRubric.java`

<span id="case-java-decision-votes"></span>

## 同一条证据投了三次票

三个分类请求都引用了同一份旧手册，另外两个分别查过新版说明和变更记录。把五次回答并排放好，再试一次每个来源只保留第一票的实验。多数意见会改变吗？

```java
var votes = List.of("allow","allow","allow","hold","hold");
var sources = List.of("old","old","old","guide","log");
var first = new LinkedHashMap<String, String>();
for (int j = 0; j < votes.size(); j++) {
    first.putIfAbsent(sources.get(j), votes.get(j));
}
System.out.println(majority(votes));
System.out.println(majority(new ArrayList<>(first.values())));
System.out.println(majority(List.of("allow","hold")));
```

**完整程序输出的第 3 至 5 行**

```text
allow
hold
review
```

逐次计票时旧手册支持的结论拿了五票中的三票。按来源合并后暂缓拿到三票中的两票。末行双方各半，没有严格多数。结论翻转只能说明它对重复来源很敏感，新版说明和变更记录也可能来自同一人。

我会把翻转的案例送人核对版本、生效时间和原句。同源内部若互相矛盾，先展示冲突。取第一票只适合这次敏感性实验，不能充当正式裁决。

完整示例 · `java-decision-votes/DecisionVotes.java`

<span id="case-java-decision-margin"></span>

## 冠军只拿了十二分，领先十分够吗

把两个分类器接到同一个分流器上。一个经常打九十分，另一个很少超过二十分。两次第一名都恰好领先十分，能据此让工单跳过人工吗？试加一条仅供实验的最低分规则。

```java
for (int[] pair : new int[][]{{90,80}, {12,2}, {80,90}, {101,70}}) {
    boolean margin = clear(pair[0], pair[1]);
    boolean release = margin && pair[0] >= 60;
    System.out.println(margin + " " + release);
}
```

**完整程序输出的第 3 至 6 行**

```text
true true
true false
false false
false false
```

左列看原规则，右列再要求第一名至少 60 分。90 和 80 这对，两关都过。12 和 2 也差十分，第二关却过不了。往下看，80 排在 90 前头，下一行又冒出个 101 分。后两行在检查输入时就该拦下，混进普通复核队列，谁还会想到回去查排错的名次？

把输入错误单独计数。对合法结果按模型版本、首位分数和分差分组，再看每组的人工通过率。六十分是实验参数，上线前要用各自的标注样本重新选。

完整示例 · `java-decision-margin/DecisionMargin.java`

<span id="case-java-decision-escalation"></span>

## 阈值前后一分钱，谁有最后决定权

有位同事想把不确定性检查移到金额判断之前，理由是这样读起来更顺。先把金额压到规则边缘，再把置信状态翻转，观察哪几张单子会被这次重排改变。

```java
for (long amount : new long[]{99999, 100000, 100001}) {
    for (boolean unsure : new boolean[]{false, true}) {
        String current = queue(amount, unsure);
        String reordered = unsure ? "review" : queue(amount, false);
        if (!current.equals(reordered)) {
            System.out.println(amount + " " + current + " " + reordered);
        }
    }
}
```

**完整程序输出的第 3 至 4 行**

```text
100000 two-reviewers review
100001 two-reviewers review
```

六种组合里恰好两种改变了去向。它们都同时命中金额条件与不确定条件。提早返回普通复核会让要求两人处理的工单只走一次复核，刚好等于阈值的那一笔也受影响。

我会把“金额达到阈值时，无论置信度如何都需要两人”写成独立测试。以后若再增加特殊类别，也要把它和已有条件交叉组合，明确谁能覆盖谁。

完整示例 · `java-decision-escalation/DecisionEscalation.java`

## 参考资料

- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)
- [Spring AI 2.0.0 GA](https://spring.io/blog/2026/06/12/spring-ai-2-0-0-GA-available-now/)
- [Java 17 · JLS 14.11](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.11)
- [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)
- [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)

## 读后有感

“请别再扣一次。”六个字，进支付组时还在，转到退款组时要是只剩下“支付异常”，这张工单就白跑了一趟。三张选票里，顾客连一张都没拿到，倒是他这句话最该跟着走。

## 思考

人工队列已满。顾客说钱已扣，订单还显示未支付，暂时查不到银行回执。此刻能告诉他哪些进度？页面上的“再付一次”该怎么处理，理由是什么？
