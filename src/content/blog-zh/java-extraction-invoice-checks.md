---
title: "发票识别的最后一米，怎样拦下一张看似合格的错单"
description: "按字段、行项目、原文证据和修复次数逐层检查，给无法确认的单据留下出口。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Structured Output"]
draft: false
---
样票 A17 和识别结果并排放。先盖住合计那一栏，试着给收货员和会计各写一句话。

| 原件 | 数量 | 备注 |
| --- | --- | --- |
| 第 1 行，同一物料 | 2 箱 | 每箱 12 件 |
| 第 2 行，同一物料 | 2 件 | 赠品 |

收货员能核出 2 × 12 + 2 = 26 件。会计手里却还缺一项依据。模型报的是“数量 4，单价 30，合计 120”。它把两箱和两件凑成了四份，赠品也跟着进了算式。即使乘法全对，光靠上表也说不清 30 是每箱、每件，还是模型猜出来的。

先给 A17 留两行，保住原行号、单位和赠品标记。收货数量可以继续核对，金额暂列待核，回原件找计价依据。接下来换一张行金额齐全的样票，看看金额相加能帮我们排除什么。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。先把下方的完整类存成 `LineTotal.java`，运行 `java LineTotal.java`。做到后面的引用核对时，再解压进入 `java-citation-ids`，运行 `java CitationIds.java`，把结果和 `expected.txt` 比对。包里对应本文的两个目录是 `java-citation-ids` 和 `java-bounded-repair`。前七段程序都给出了完整类，按各自的类名另存为同名的 `.java` 文件即可单独运行。

<span id="case-java-line-total"></span>

## 用行合计交叉检查模型提取的账单

下面的 `LineTotal` 只拿到两笔已提取的行金额，单位都是分。先算 125 + 275，再分别与票面合计 400、399 对照。代码还会拒绝空列表和负数。这里没有传入单价和数量，所以就算打印 `true`，A17 那种单位混用仍要另查。

```java
import java.util.*;

public class LineTotal {
  static boolean balances(List<Integer> lines, long total) {
    return !lines.isEmpty()
        && lines.stream().allMatch(n -> n >= 0)
        && lines.stream().mapToLong(Integer::longValue).sum() == total;
  }

  public static void main(String[] args) {
    var actual1 = balances(List.of(125, 275), 400);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = balances(List.of(125, 275), 399);
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
true
false
```

两笔加起来是 400 分，第二张票差一分。凭这个 `false` 还指不出哪儿抄错了。把 125 改成 124，275 改成 276，票面总数仍填 400，再跑一次。两处抄错刚好相抵，照样能过。要往回查，得知道这两个数各抄自原件哪一行。

<span id="case-java-extraction-duplicates"></span>

## 按行号发现重复提取的发票明细

第二页也有第 2 行，这和第一页第 2 行被抄两次是两件事。把页号写进行标识，一份提取结果里究竟多出哪一行，就有了可回查的依据。

```java
import java.util.*;

public class ExtractionDuplicates {
  static boolean unique(List<String> positions) {
    return new HashSet<>(positions).size() == positions.size();
  }

  public static void main(String[] args) {
    var actual1 = unique(List.of("p1:2", "p2:2"));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = unique(List.of("p1:2", "p1:2"));
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
true
false
```

页号不同的第二行有两个来源。两个 p1:2 却只对应一个来源，集合大小因此小于输入列表。

<span id="case-java-required-fields"></span>

## 区分提取结果中的空字段与完整记录

表单返回成功，记录里也确实有那个键。打开一看，值只有几个空格。决定一条提取记录能否入库时，要把这种样本与真正有内容的字段放在一起测。

```java
import java.util.*;

public class RequiredFields {
  static List<String> missing(Map<String, String> row) {
    return List.of("vendor", "amount").stream()
        .filter(k -> row.getOrDefault(k, "").isBlank())
        .toList();
  }

  public static void main(String[] args) {
    var actual1 = missing(Map.of("vendor", "Ada", "amount", "8"));
    if (!Objects.equals(actual1, List.of())) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = missing(Map.of("vendor", " "));
    if (!Objects.equals(actual2, List.of("vendor", "amount")))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
[]
[vendor, amount]
```

第一行 `[]` 表示没有缺项。第二次商户名只填了一个空格，金额连键都没有。`getOrDefault` 把找不到的金额暂作空串，`isBlank` 就能把两项都挑出来。试着在第一张表里把金额 `"8"` 换成 `"八元整"`。缺项清单依旧是空的，至于下游读不读得懂这笔钱，还没查。

<span id="case-java-unknown-boolean"></span>

## 保留抽取结果中的“不确定”

客户明确说“不要续订”，和邮件里根本没谈续订，会触发不同的后续动作。给提取结果留出第三种状态，客服就能区分该办理取消，还是先追问一句。

```java
import java.util.*;

public class UnknownBoolean {
  static String consent(String s) {
    return switch (s.strip().toLowerCase(Locale.ROOT)) {
      case "yes" -> "granted";
      case "no" -> "declined";
      default -> "unknown";
    };
  }

  public static void main(String[] args) {
    var actual1 = consent("no");
    if (!Objects.equals(actual1, "declined")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = consent("");
    if (!Objects.equals(actual2, "unknown")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
declined
unknown
```

`no` 才是明确拒绝。空串走的是 `default`，程序还没学会识别的说法也走这里。回到 A17，赠品栏空着和原件写着“非赠品”也该分开记。

<span id="case-java-quantity-units"></span>

## 统一商品尺寸的计量单位

仓库要的是统一单位，商品页却可能把长度写成厘米或毫米。先看数值身旁的单位，再决定乘数；遇到陌生单位时，把原值和原文一起留给复核。

```java
import java.util.*;

public class QuantityUnits {
  static String mm(int n, String unit) {
    if (n < 0) return "review";
    return switch (unit) {
      case "mm" -> String.valueOf(n);
      case "cm" -> String.valueOf(10L * n);
      default -> "review";
    };
  }

  public static void main(String[] args) {
    var actual1 = mm(12, "cm");
    if (!Objects.equals(actual1, "120")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = mm(12, "inch");
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
120
review
```

`12 cm` 能换成 120 毫米。`inch` 这个分支没写，程序留给人看。A17 的“箱”还多一层麻烦。厘米换毫米的倍数可以写死，箱换件的 12 却得从这张票上读，换一种物料就未必作数了。

<span id="case-java-iso-dates"></span>

## 复核模型从预约邮件提取的日期

预约邮件上的日期要交给日历。字符串长得像年、月、日，还得能落到日历上真实存在的一天。把越过月末的输入与一条有效日期放在同一个测试里。

```java
import java.time.*;
import java.util.*;

public class IsoDates {
  static boolean date(String s) {
    try {
      LocalDate.parse(s);
      return true;
    } catch (DateTimeException e) {
      return false;
    }
  }

  public static void main(String[] args) {
    var actual1 = date("2024-02-29");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = date("2026-02-29");
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
true
false
```

同样写 2 月 29 日，2024 年的能排进日历，2026 年的排不进。若原件写着 2024 年，模型却抄成另一个闰年，这一关还会放行。

<span id="case-java-evidence-span"></span>

## 检查摘录是否真的出现在原材料里

退款说明里多了一个 free，客服看到的承诺就变了。核对模型摘录时，可以先做一项便宜的检查：连同这个词一起，整段话在原材料的哪个位置出现过？

```java
import java.util.*;

public class EvidenceSpan {
  static boolean quoted(String doc, String quote) {
    return !quote.isBlank() && doc.contains(quote);
  }

  public static void main(String[] args) {
    var actual1 = quoted("Returns within 30 days", "30 days");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = quoted("Returns within 30 days", "free returns");
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
true
false
```

原文 `Returns within 30 days` 里找得到 `30 days`，找不到 `free returns`。再试一句假设的原文 `No free returns`。这次程序会返回 `true`，客服要是只摘后面两个词，意思正好说反了。

<span id="case-java-citation-ids"></span>

## 引用编号还在，原来那句话却搬家了

售后说明改版，原来的第二段讲退货时效，新版第二段讲寄件地址。旧回答还引用 `p2`，用户点开却看不见天数。怎样让一次范围检查发现这次错位？

```java
import java.util.*;

public class CitationIds {
  static boolean cited(Set<String> context, List<String> refs) {
    return !refs.isEmpty() && context.containsAll(refs);
  }

  public static void main(String[] args) {
    var actual1 = cited(Set.of("p1", "p2"), List.of("p2"));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = cited(Set.of("p1"), List.of("p9"));
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    var oldIds = Set.of("returns@1/p2");
    var newIds = Set.of("returns@2/p2");
    var refs = List.of("returns@1/p2", "returns@1/p2");
    System.out.println(cited(Set.of("p2"), List.of("p2")));
    System.out.println(cited(oldIds, refs));
    System.out.println(cited(newIds, refs));
    System.out.println(new HashSet<>(refs).size());
  }
}
```

```text
true
false
true
true
false
1
```

裸编号仍在范围内。带着文档与版本的引用能通过旧快照，在新版里找不到相同标识。最后一行还指出另一处错觉，重复引用两次只提供了一个独立段落。即使编号有效，段落也可能根本没写回答中的天数。

发布回答时保存当次可见的版本和段落位置。回放时先解析旧版本，再把主张与原句并排核对。旧资料已撤回时标出失效，别静默跳转到新版同号段落。

完整示例 · `java-citation-ids/CitationIds.java`

<span id="case-java-bounded-repair"></span>

## 两条报错互换位置，算修好了一步吗

校验器先抱怨缺日期，再抱怨缺币种。重跑之后两条报错顺序颠倒。用整串错误做指纹会让一次宝贵的重试机会花在原地踏步上。把错误拆开再比较一次。

```java
String before = "date,currency", after = "currency,date";
String[] codes = before.split(",");
java.util.Arrays.sort(codes);
System.out.println(next(0, before, after));
System.out.println(next(0, String.join(",", codes), after));
System.out.println(next(1, after, "date"));
System.out.println(next(1, "date", ""));
```

**完整程序输出的第 3 至 6 行**

```text
repair
review
review
accept
```

第二行把两项都按字母顺序比较，识别出问题没有变化。第三行确实少了一项，但次数已经用完。最后一行通过校验，次数上限只约束继续尝试，已经合格的结果照常接收。

实际指纹我会用字段路径和错误码组成有序列表，两侧都排序。缺少必须由用户提供的日期时直接追问，给模型更多次数也不能补齐事实。

完整示例 · `java-bounded-repair/BoundedRepair.java`

## 参考资料

- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)
- [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)
- [Java 17 · Locale](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Locale.html)
- [Java 17 · LocalDate](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/LocalDate.html)
- [Spring AI 2.0.0 GA](https://spring.io/blog/2026/06/12/spring-ai-2-0-0-GA-available-now/)
- [Java 17 · String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Java 17 · HashSet](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashSet.html)
- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)

## 读后有感

真要我去收货，拆开两箱数到二十四，外头还两件，二十六，签字。会计在后头等着抄数量，我得赶紧把笔帽扣上。劳驾，您那一栏的单位是箱。

## 思考

补拍的原件写明每箱 30 元，两件赠品免费。收货单上写 26，付款单的数量栏填多少？把两张单上的单位也补齐，账单上该付多少钱？
