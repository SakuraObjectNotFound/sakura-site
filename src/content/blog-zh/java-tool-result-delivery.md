---
title: "一次工具调用返回了半张表，助手该怎样作答"
description: "给异步结果配对，区分终态、分页和截断，避免把小计写成总计。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Tool Calling"]
draft: false
---

库房有 23 行记录，每页十行，调用预算只够两页。第二页先到，第一页随后成功。把 20 行的小计写成库存总额，即使每个数字都抄对也会误导采购。让结果同时携带调用编号、已读范围、后续游标和终止原因，先回答能确定的那部分。

重放时再加一个条件。两次返回的页码不同，但边界上有一条记录的主键相同。此时虽收到了 20 行，去重后只有 19 行。只有总数 23 和两页结果来自同一快照，才能进一步断定还缺 4 条。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-tool-budget`，运行 `java ToolBudget.java`，把结果和 `expected.txt` 比对。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-tool-budget"></span>

## 第一次超时，第二次重试还算次数吗

一次回答最多尝试两次外部查询。模型先给了格式不完整的请求，修好后发出一次查询却超时，接着重试成功，最后还想补查详情。把扣减动作放在哪一行会改变结局？

```java
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

public class ToolBudget {
  static boolean reserve(AtomicInteger remaining) {
    return remaining.getAndUpdate(n -> n > 0 ? n - 1 : 0) > 0;
  }

  public static void main(String[] args) {
    var actual1 = reserve(new AtomicInteger(1));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = reserve(new AtomicInteger(0));
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    var left = new AtomicInteger(2);
    for (String step : List.of("invalid","timeout","retry","details")) {
        if (step.equals("invalid")) {
            System.out.println("local " + left.get());
            continue;
        }
        boolean allowed = reserve(left);
        System.out.println(step + " " + allowed + " " + left.get());
    }
  }
}
```

```text
true
false
local 2
timeout true 1
retry true 0
details false 0
```

本地校验拦下第一项，两个名额都在。已经发送的超时请求可能仍在上游执行，因此保留扣减。第二次尝试用完剩余名额，额外详情没有发出。若每次超时都退款，持续超时就能让循环一直跑下去。

这里限制的是外部尝试次数。还应给模型改参数的循环设步数上限，并给整轮设置截止时间。并行调用共用同一个请求预算，分别记下请求结果。

完整示例 · `java-tool-budget/ToolBudget.java`

<span id="case-java-tool-correlate"></span>

## 两份回复抢同一个编号，保留哪份

并行查询价格和库存。库存先到，价格随后连到三次，第二次是重发，第三次给出了不同的值。直接写入字典只会留下最后一个结果。我们在覆盖发生之前识别冲突。

```java
var ids = List.of("price","stock","eta");
var replies = new HashMap<String,String>();
var conflicts = new TreeSet<String>();
for (String[] e : new String[][]{{"stock","3"},{"price","10"},{"price","10"},{"price","12"}}) {
    String prior = replies.putIfAbsent(e[0], e[1]);
    if (prior != null && !prior.equals(e[1])) conflicts.add(e[0]);
}
for (String id : conflicts) replies.put(id, "CONFLICT");
System.out.println(ordered(ids, replies));
```

**完整程序输出的第 3 行**

```text
[CONFLICT, 3, PENDING]
```

相同的价格重发没有改变状态。十和十二同时出现时，系统把价格位置留给冲突标记。库存仍排在第二位，尚未返回的到货时间也保留了位置。读者能分清哪一格还要等，哪一格需要核对。

真实请求用独立调用编号，别把工具名当唯一键。限制回包属于当前轮次，并将状态和业务值分开存放，避免商品本身就叫 `PENDING` 时产生歧义。

完整示例 · `java-tool-correlate/ToolCorrelate.java`

<span id="case-java-tool-outcomes"></span>

## 查询成功却没有记录，和超时差在哪

用户问今天有没有快递。列表接口正常返回空数组，另一轮查询却在网关超时。再加一条编号不存在的详情查询。把状态码与结果条数放在一起，试着写出三种用户能理解的回答。

```java
record Response(int http, int rows) {}
for (var response : List.of(new Response(200,0), new Response(200,2),
                            new Response(404,0), new Response(504,0))) {
    String state = outcome(response.http());
    if (response.http() == 200 && response.rows() == 0) state = "empty-list";
    System.out.println(state);
}
```

**完整程序输出的第 3 至 6 行**

```text
empty-list
found
missing
unavailable
```

第一行可以说“本次查询范围内没有快递”。第三行按本例详情接口约定表示编号未找到。第四行连结果都没拿到，无法据此宣布今天没有快递。零条记录在不同状态下能支持的结论相差很远。

先按各接口契约校验响应结构，再提供可展示的状态和下一步建议。成功响应若缺少必填列表，单独记录解析失败。重试只在请求适合重复且还有预算时进行。

完整示例 · `java-tool-outcomes/ToolOutcomes.java`

<span id="case-java-tool-pagination"></span>

## 第一页读完，列表少了一条

列表按编号升序排列，每页两条。读完 A、B 后，A 被移出列表。第二次请求仍然从偏移量二开始，C 还会露脸吗？把固定偏移和从最后一个编号继续的结果摆在一起。

```java
var original = List.of("A","B","C","D","E");
int offset = nextOffset(0, 2, original.size());
var changed = List.of("B","C","D","E");
String last = original.get(offset - 1);
System.out.println(changed.stream().skip(offset).limit(2).toList());
System.out.println(changed.stream().filter(id -> id.compareTo(last) > 0).limit(2).toList());
System.out.println(nextOffset(offset, 2, changed.size()));
```

**完整程序输出的第 3 至 5 行**

```text
[D, E]
[C, D]
-1
```

删除 A 后，C 已经从第三个位置前移到第二个。偏移量二让客户端跳过 B 和 C，随后还收到结束标记。按编号从 B 之后继续，C 仍能出现。这里依赖编号唯一且顺序稳定。

静态导出可以固定快照后使用偏移量。动态列表使用续页标记时，还要绑定原查询的筛选条件和排序方式。读者切换筛选条件就从第一页重新开始。

完整示例 · `java-tool-pagination/ToolPagination.java`

<span id="case-java-tool-projection"></span>

## 上游多加了三列，模型会看到哪些

配送工具原本只返回状态和到达时间。新版本加了仓库备注、界面颜色和内部编号。再模拟一个没有预计时间的订单，检查投影能否同时处理新增字段和缺失字段。

```java
var base = Map.of("status","sent","eta","Friday");
var extended = new HashMap<>(base);
extended.putAll(Map.of("note","shelf 2","color","blue","internalId","k9"));
System.out.println(project(extended).equals(project(base)));
System.out.println(project(extended));
System.out.println(project(Map.of("status","waiting")));
System.out.println(project(Map.of("eta","")));
```

**完整程序输出的第 3 至 6 行**

```text
true
{status=sent, eta=Friday}
{status=waiting}
{eta=}
```

投影在上游加列前后保持相同。第三行没有预计时间，第四行却包含一个空字符串。原函数按键是否存在决定复制，因此会保留这种差别。若把两个情况都渲染成“今天到”，用户会得到一条编出来的承诺。

先约定缺失、空白和合法日期各自的展示方式。界面颜色可以留给前端。对允许进入模型的状态值仍做枚举校验，避免上游在同名字段里塞入大段说明。

完整示例 · `java-tool-projection/ToolProjection.java`

<span id="case-java-tool-truncate"></span>

## 没截断代理对，重音却消失了

摘要开头可能是一个表情，也可能是带重音的字母。把两个看起来相同的 é 分别写成单一码点和字母加组合符，再把预算压到一个码点。读者看到的首字符还一样吗？

```java
for (String s : List.of("😀!", "\u00e9!", "e\u0301!")) {
    String cut = preview(s, 1);
    System.out.printf(Locale.ROOT, "%s %d %d U+%04X%n",
        cut, cut.length(), cut.codePointCount(0, cut.length()), cut.codePointAt(0));
}
```

**完整程序输出的第 3 至 5 行**

```text
😀 2 1 U+1F600
é 1 1 U+00E9
e 1 1 U+0065
```

表情占两个 UTF-16 代码单元，一个码点的预算能完整保留它。预组合的 é 也完整留下。最后一行的重音原本在下一个码点，截短后只剩 e。对人眼而言，字母和组合重音通常构成一个字素簇。

界面摘要若要求保留完整可见字符，按字素簇边界截取并测组合符和多码点表情。模型预算另用目标分词器测量，把省略号和外层格式也算进去。

完整示例 · `java-tool-truncate/ToolTruncate.java`　在该文件的目录里运行 `java "-Dfile.encoding=UTF-8" ToolTruncate.java`。第二行留空也算一行。遇到断言失败，先确认文件里的花朵没有变成乱码。

## 参考资料

- [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)
- [Java 17 · JLS 14.11](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.11)
- [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- [Unicode · Text Segmentation](https://www.unicode.org/reports/tr29/)
- [Java 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)

## 读后有感

仓库这位老熟人，第一页的末尾送我一程，第二页的开头又来接我。翻页翻出这般交情，倒叫我怎么跟采购说“又查了十件”？

## 思考

前两页收了二十行，只有十九个不同编号。再给一次调用机会。第三页交来三个新编号，末尾写着“没有下一页”。开头报过总数 23，中途库房还改过记录。采购问“这回 23 行都凑齐了吧？”请把页数、行数和不同编号数写给他看。
