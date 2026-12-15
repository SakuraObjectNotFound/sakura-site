---
title: "用前两名分差识别难判案例"
description: "冠军只赢了半个鼻尖，值得直接宣布结果吗？第一名得分很高时，第二名也可能紧追。这里使用可比较的整数评分，让第一名至少领先 10 分才自动决策。阈值需要在标注集上重选。"
pubDate: "2026-11-12"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-12，实际撰写并上线于 2026-12-12。

账单得了 90 分，物流得了 81 分。坐在派单台前，光看那个 90 很容易按下确认。把两个分数都交给路由规则，再把 81 改成 80，看哪一次能自动放行。

## 运行实验

将示例保存为 `DecisionMargin.java`，用 JDK 17 执行 `java DecisionMargin.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class DecisionMargin {
  static boolean clear(int first, int second) {
    return first >= 0 && first <= 100 && second >= 0 && second <= first && first - second >= 10;
  }

  public static void main(String[] args) {
    var actual1 = clear(90, 81);
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = clear(90, 80);
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
false
true
```

90 减 81 只有 9 分。把第二名改成 80 才恰好达到阈值，这个样本能发现严格大于与大于等于的差别。

## 参考资料

- 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## 读后有感

让第一名与第二名同分。若产品仍要求自动选择，就要把平票规则写进业务说明并评估偏差。

## 思考

不同模型的分差能直接使用同一阈值吗？
