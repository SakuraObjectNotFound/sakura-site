---
title: "用前两名分差识别难判案例"
description: "冠军只赢了半个鼻尖，值得直接宣布结果吗？第一名得分很高时，第二名也可能紧追。这里使用可比较的整数评分，让第一名至少领先 10 分才自动决策。阈值需要在标注集上重选。"
pubDate: "2026-11-12"
updatedDate: 2026-12-15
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

## 冠军只拿了十二分，领先十分够吗

把两个分类器接到同一个分流器上。一个经常打九十分，另一个很少超过二十分。两次第一名都恰好领先十分，能据此让工单跳过人工吗？试加一条仅供实验的最低分规则。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (int[] pair : new int[][]{{90,80}, {12,2}, {80,90}, {101,70}}) {
    boolean margin = clear(pair[0], pair[1]);
    boolean release = margin && pair[0] >= 60;
    System.out.println(margin + " " + release);
}
```

**新增输出**

```text
true true
true false
false false
false false
```

前两组分差完全相同，第二组被新增门槛留下。后两组分别违反了排序和取值范围，原方法也返回假。若把所有假值都解释为模型犹豫，数据管道把名次弄反的故障就混进了普通复核。

把输入错误单独计数。对合法结果按模型版本、首位分数和分差分组，再看每组的人工通过率。六十分是实验参数，上线前要用各自的标注样本重新选。

## 参考资料

- [给概率预测打 Brier 分数](/zh/blog/java-decision-brier/)
- 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## 读后有感

让第一名与第二名同分。若产品仍要求自动选择，就要把平票规则写进业务说明并评估偏差。

## 思考

不同模型的分差能直接使用同一阈值吗？
