---
title: "先预览模型建议的清单变更"
description: "把前后两张清单摊开看。用户想去掉一份牛奶。预览应复制原清单、只删除一次，再把差异交给用户，避免确认按钮出现前就改动购物车。"
pubDate: "2026-07-23"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Tool Calling"]
firstPublished: 2026-12-12
---

模型建议从购物清单删掉一项。确认框打开时，读者既要看到它打算删什么，也要能按取消回到原清单。在副本上先算一步，便能同时看见这两个状态。

## Java 17 · `java ToolPreview.java`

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

**输出**

```text
[milk]
[tea]
```

remove 以对象值为参数时只删第一次匹配。第二个例子找不到 milk，因此副本与输入内容相同。

## 清单里有两个同名商品，预览删掉了谁

购物清单里有两杯茶，一杯原味，一杯加糖，界面简写成相同名称。用户想删第二杯。先对名称列表做预览，再给每一行分配编号，比较两种确认画面。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
var names = List.of("tea","cake","tea");
var lines = List.of("tea#1","cake#2","tea#3");
System.out.println(preview(names, "tea"));
System.out.println(preview(lines, "tea#3"));
System.out.println(preview(lines, "tea#9").equals(lines));
System.out.println(lines);
```

**新增输出**

```text
[cake, tea]
[tea#1, cake#2]
true
[tea#1, cake#2, tea#3]
```

按名称删除会移走第一个匹配项，蛋糕跑到了最前面。使用行编号后，第一杯原味茶仍在。第三行说明不存在的目标会产生一份看起来正常的原样清单。末行验证预览过程一直没有写回原列表。

确认界面列出被移除的行、选项和数量，并单独提示目标已经不存在。提交时核对生成预览时的清单版本，内容变动就重新给用户看差异。

## 参考资料

- [让工具确认绑定到具体参数](/zh/blog/java-session-approval/)
- [Java 17 · ArrayList](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayList.html)
- 版本背景 · 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## 读后有感

保存原始清单并在预览后打印它，再检查确认页面关闭时的状态。预览产生的内容应该适合直接丢弃。

## 思考

预览之后库存变化，用户批准的是哪一个版本？
