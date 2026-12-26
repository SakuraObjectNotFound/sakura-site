---
title: "工具接口升级时，旧版助手还能安全调用吗"
description: "从工具清单、缺省参数和缓存键一直查到用户确认的预览。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Tool Calling", "AI News", "langchain4j"]
draft: false
---
旧助手问“还有几件”，一直查的是东、西两仓的合计。新版本给库存工具加了个可选的仓库参数。升级完，老问题偶尔只回 8 件，可西仓明明还有 3 件。

先在一个有权查看两仓的测试账号下固定库存。东仓 8 件，西仓 3 件。把这次兼容约定写成三张小票，实际接入时以自己的接口约定为准。

| 调用时发出的参数 | 这次测试应看到的结果 |
| --- | --- |
| `{}` | 沿用旧范围，共 11 件 |
| `{"warehouse":"east"}` | 只查东仓，8 件 |
| `{"warehouse":""}` | 提示仓库名不能为空，不查库存 |

先清缓存，按表格顺序跑完。再清一次，倒过来跑。若只有在查完东仓后，空对象才回 8 件，先比这两次调用实际拿到的仓库范围和缓存键。若第一次空对象就回 8 件，先看新版客户端有没有替旧请求补上默认值。

后面的分页例子会再试一次“省略”和“显式传值”。切换团队、重放队列里的旧任务时，也要回到当次调用的授权范围核对。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-tool-catalog`，运行 `java ToolCatalog.java`，把结果和 `expected.txt` 比对。包里的五段完整程序演示本地规则。注解发现、参数默认值和 MCP 客户端选路要通过实际的接口做集成测试。

<span id="case-java-tool-catalog"></span>

## 工具列表发出去后，用户撤回了确认

用户刚同意预留库存，模型拿到两个可用工具。请求还在队列里，用户又取消了这一步。保留旧目录，模拟执行时重新读取状态，看看查询库存和预留库存会有什么不同。

```java
import java.util.*;

public class ToolCatalog {
  static List<String> tools(boolean confirmed) {
    return confirmed ? List.of("stock", "reserve") : List.of("stock");
  }

  public static void main(String[] args) {
    var actual1 = tools(false);
    if (!Objects.equals(actual1, List.of("stock"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = tools(true);
    if (!Objects.equals(actual2, List.of("stock", "reserve")))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    var offered = tools(true);
    var current = tools(false);
    for (String request : List.of("stock","reserve","ship")) {
        boolean listed = offered.contains(request);
        boolean eligible = listed && current.contains(request);
        System.out.println(request + " " + listed + " " + eligible);
    }
  }
}
```

```text
[stock]
[stock, reserve]
stock true true
reserve true false
ship false false
```

别把开头两个方括号当成时间顺序。程序先分别试了“未确认”和“已确认”各能列出什么。下面三行才演撤回，工具名后的第一列问当初有没有列给模型，第二列问现在还准不准用。`reserve true false` 正好赶上这次变动。查询库存一直可以做，发货从没开放过。

把工单版本、确认的具体参数和发起人一起带到执行端复核。检查后若状态仍可能并发改变，让实际更新也带版本条件，失败就返回新预览。

完整示例 · `java-tool-catalog/ToolCatalog.java`

<span id="case-release-lab-inherited-tool-catalog"></span>

## 工具声明移到 Java 接口后，模型还能看见它吗

LangChain4j 1.16.0 支持继承父类和接口上声明的 @Tool 方法。重构后单元测试仍能直接调用实现类，模型看到的工具清单则需要另查。 [langchain4j/langchain4j 1.16.0 · 2026-06-05](https://github.com/langchain4j/langchain4j/releases/tag/1.16.0)

### 对照接口和实现类里的工具名

为查书工具准备三个微型实现，把同一声明分别留在具体类、父类和接口中，一次只注册一个。让假的聊天模型截取第一份请求，把工具名、说明和参数结构保存下来。断言每次都只有一个查书工具，再各发一次相同参数的调用确认实现被执行一次。

<span id="case-java-tool-version"></span>

## 旧版调用量归零，队列里还有昨天的任务

实时流量已经全部切到报价工具第二版。发布人员准备删除第一版处理器。这时打开延迟队列，发现昨天创建的一条请求还没到执行时间。把实时调用和待执行任务一起送进路由表。

```java
var live = List.of(2,2,2);
var delayed = List.of(1,2,3);
for (var queue : List.of(live, delayed)) {
    var counts = new TreeMap<String,Integer>();
    for (int v : queue) counts.merge(handler("quote", v), 1, Integer::sum);
    System.out.println(counts);
}
System.out.println(handler("quote", 1).equals(handler("quote", 2)));
```

**完整程序输出的第 3 至 5 行**

```text
{current=3}
{current=1, legacy=1, unsupported=1}
false
```

第一行确实只有新版，第二行却还需要一次旧版处理，也有一次未识别版本。末行说明同一工具名下两个版本走的是不同入口。强行把旧任务指向新版，可能改变字段的单位、默认值或必填条件。

停用前检查延迟任务、失败重试和历史回放各自保留多久。用保存的旧请求测试迁移后的输入和响应，给未知版本明确的错误去向，再安排删除时间。

完整示例 · `java-tool-version/ToolVersion.java`

<span id="case-java-tool-required-argument"></span>

## 一张订单号从输入框走到查询结果

把五条输入交给一个假的订单目录。里面只有 `O000123`，开头是大写字母 O。保留前导零、大小写、全角数字和空格，看看哪些输入真的走到了查询步骤。

```java
var catalog = Set.of("O000123");
int calls = 0;
for (String id : List.of("O000123","O000124","o000123","O０００１２３"," O000123 ")) {
    if (!validOrder(id)) {
        System.out.println("format");
        continue;
    }
    calls++;
    System.out.println(catalog.contains(id) ? "found" : "missing");
}
System.out.println(calls);
```

**完整程序输出的第 3 至 8 行**

```text
found
missing
format
format
format
2
```

六位数字允许以零开头。第二条格式完全合格，目录里却没有这张单。后三条分别违反大写前缀、半角数字和完整匹配的要求。总共只查询两次，格式问题可以在输入阶段立刻反馈。

订单号全程按字符串保存。若产品允许清理粘贴带来的首尾空格，就在入口明确处理并展示清理后的值。真实查询仍需限定在当前用户可见的订单内。

完整示例 · `java-tool-required-argument/ToolRequiredArgument.java`　在该文件的目录里运行 `java "-Dfile.encoding=UTF-8" ToolRequiredArgument.java`。

<span id="case-release-lab-omitted-tool-parameters"></span>

## 工具调用省略一项参数时，谁来填默认值

LangChain4j 1.15.0 支持给 @Tool 参数设置默认值。做分页查询时，省略 limit、显式给出 0 和给出 3 是三份不同的请求。 [langchain4j/langchain4j 1.15.0 · 2026-05-15](https://github.com/langchain4j/langchain4j/releases/tag/1.15.0)

### 默认十条，传零时怎么办

选一个只读的目录查询方法，把默认条数设为 10。让测试入口将三份参数送入实际的工具执行路径，在方法入口记录拿到的数。第一份应验证默认 10，第三份验证 3。零的处理另行写成业务约定，例如明确返回空页或给出参数错误。还有一种情况是 JSON null，把它单列，记录测试版本的行为。

<span id="case-release-lab-mcp-client-supplier-context"></span>

## 两个测试目录，检查 MCP 客户端选中了哪一个

LangChain4j 1.20.1 允许带 @McpClientSupplier 的方法接收供应器参数。应用按租户选择工具目录时，可以直接验证选择发生在哪次调用上。 [langchain4j/langchain4j 1.20.1 · 2026-09-25](https://github.com/langchain4j/langchain4j/releases/tag/1.20.1)

### 两个目录里各放一份辨识标记

建立两个内存测试客户端，各自只公布一个名字不同的只读工具。依次以 A、B、A 三个上下文请求列表，记录供应器收到的参数和返回工具名。预期顺序要回到 A。再用一个空上下文试验应用约定的行为，把它写进测试。整套练习只需要本地假的工具目录。

<span id="case-java-tool-cache-key"></span>

## 同一家店的两位顾客，报价能共用吗

租户 A 的商品 17 统一用欧元展示。两位顾客看到的目录相同，一人有会员折扣，另一人没有。试着先缓存第一位的最终报价，再拿另一位的信息去读取。

```java
record Quote(String tenant, String sku, String currency, String account, int revision) {}
var saved = new Quote("A","17","EUR","member",4);
var cache = Map.of(saved, 900);
for (String user : List.of("member","guest")) {
    var key = new Quote("A","17","EUR",user,4);
    System.out.println(same("A","EUR") + " " + cache.getOrDefault(key, -1));
}
System.out.println(cache.containsKey(new Quote("A","17","EUR","member",5)));
```

**完整程序输出的第 3 至 5 行**

```text
true 900
true -1
false
```

调用 `same("A","EUR")` 时明明只传了两个值，第三个在哪儿？打开完整程序，商品编号 17 写在 `same` 里面。店、商品和币种都相同，所以两行开头都是 `true`。

右边的报价还要对上账号和价格修订号。会员拿到 900 欧分，也就是 9 欧元。访客读到的 −1 是程序用来表示“没存过这份报价”的记号。末行仍用会员账号，把修订号从 4 改成 5，这时也得重查。

能共用的目录价和结算时的个人优惠可以分层缓存。实际账户标识取自已验证的会话，命中缓存后仍按当前权限判断能否展示，别把缓存键当成访问许可。

完整示例 · `java-tool-cache-key/ToolCacheKey.java`

<span id="case-java-tool-preview"></span>

## 清单里有两个同名商品，预览删掉了谁

购物清单里有两杯茶，一杯原味，一杯加糖，界面简写成相同名称。用户想删第二杯。先对名称列表做预览，再给每一行分配编号，比较两种确认画面。

```java
var names = List.of("tea","cake","tea");
var lines = List.of("tea#1","cake#2","tea#3");
System.out.println(preview(names, "tea"));
System.out.println(preview(lines, "tea#3"));
System.out.println(preview(lines, "tea#9").equals(lines));
System.out.println(lines);
```

**完整程序输出的第 3 至 6 行**

```text
[cake, tea]
[tea#1, cake#2]
true
[tea#1, cake#2, tea#3]
```

按名称删除会移走第一个匹配项，蛋糕跑到了最前面。使用行编号后，第一杯原味茶仍在。第三行说明不存在的目标会产生一份看起来正常的原样清单。末行验证预览过程一直没有写回原列表。

确认界面列出被移除的行、选项和数量，并单独提示目标已经不存在。提交时核对生成预览时的清单版本，内容变动就重新给用户看差异。

完整示例 · `java-tool-preview/ToolPreview.java`

## 参考资料

- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)
- [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- [Java 17 · ArrayList](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayList.html)

## 读后有感

拿新版客户端扮老顾客，有时它会热心地替我填好东仓。那张真正省略过仓库名的旧请求，脱敏以后倒很值得留下。它能帮我分清西仓那 3 件是出了门就丢了，还是查缓存时才丢的。

## 思考

同一个账号，先查东仓再发空对象，结果都是 8 件。单独发空对象却能得到 11 件。你会保留哪两次请求的哪些信息，验证是不是共用了一条缓存？
