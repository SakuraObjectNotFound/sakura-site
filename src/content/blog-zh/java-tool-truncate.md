---
title: "按 Unicode 码点截短工具摘要"
description: "截短摘要时，别把一个笑脸留成半张。订单备注含表情时，按 char 截断可能留下半个代理对。用码点计数限制预览；组合字形和模型 token 仍有各自的计数规则。"
pubDate: "2026-07-31"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Tool Calling"]
---

> 系列编排日期为 2026-07-31，实际撰写并上线于 2026-12-12。

摘要栏只够显示几个字符，最后一位刚好是一个表情。Java 字符串按 UTF-16 编址，直接按下标截断可能把它切成一半。先找好码点边界再取前缀。

## 运行实验

将示例保存为 `ToolTruncate.java`，用 JDK 17 执行 `java ToolTruncate.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class ToolTruncate {
  static String preview(String s, int cap) {
    if (cap < 0) throw new IllegalArgumentException();
    int n = Math.min(cap, s.codePointCount(0, s.length()));
    return s.substring(0, s.offsetByCodePoints(0, n));
  }

  public static void main(String[] args) {
    var actual1 = preview("A🌸B", 2);
    if (!Objects.equals(actual1, "A🌸")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = preview("abc", 0);
    if (!Objects.equals(actual2, "")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
A🌸

```

先计算目标码点对应的 UTF-16 下标，再截取前缀。上限为零时自然得到空预览。

## 没截断代理对，重音却消失了

摘要开头可能是一个表情，也可能是带重音的字母。把两个看起来相同的 é 分别写成单一码点和字母加组合符，再把预算压到一个码点。读者看到的首字符还一样吗？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (String s : List.of("😀!", "\u00e9!", "e\u0301!")) {
    String cut = preview(s, 1);
    System.out.printf(Locale.ROOT, "%s %d %d U+%04X%n",
        cut, cut.length(), cut.codePointCount(0, cut.length()), cut.codePointAt(0));
}
```

**新增输出**

```text
😀 2 1 U+1F600
é 1 1 U+00E9
e 1 1 U+0065
```

表情占两个 UTF-16 代码单元，一个码点的预算能完整保留它。预组合的 é 也完整留下。最后一行的重音原本在下一个码点，截短后只剩 e。对人眼而言，字母和组合重音通常构成一个字素簇。

界面摘要若要求保留完整可见字符，按字素簇边界截取并测组合符和多码点表情。模型预算另用目标分词器测量，把省略号和外层格式也算进去。

## 参考资料

- [Unicode · Text Segmentation](https://www.unicode.org/reports/tr29/)
- [搜索词中的组合重音如何对齐](/zh/blog/java-workshop-nfc/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- 2026-07-28 · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

## 读后有感

用带肤色修饰符的表情再试一次。若产品要求预览里每个可见字形都完整，需要把计数单位改成字素簇。

## 思考

模型输入上限以 token 计时，应在哪里重新度量？
