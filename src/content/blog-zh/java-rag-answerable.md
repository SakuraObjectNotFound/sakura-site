---
title: "给资料不足的回答单独计分"
description: "有时候「资料不足」是全卷唯一的满分答案。在没有答案的资料里硬猜，与有证据却拒答，是两种不同的损失。先按人工标注的可回答性和系统是否回答生成四格计数。"
pubDate: "2026-08-17"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-17，实际撰写并上线于 2026-12-12。

同样是一道没答对的题，可能是资料就在手边却放弃了，也可能是资料里根本找不到依据却硬给了答案。回看评测记录时，把“有无证据”和“是否作答”并排放好，才知道该改哪一步。

## 运行实验

将示例保存为 `RagAnswerable.java`，用 JDK 17 执行 `java RagAnswerable.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RagAnswerable {
  static String bucket(boolean answerable, boolean answered) {
    if (answerable) return answered ? "check-content" : "missed";
    return answered ? "unsupported" : "abstained";
  }

  public static void main(String[] args) {
    var actual1 = bucket(false, true);
    if (!Objects.equals(actual1, "unsupported")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = bucket(true, false);
    if (!Objects.equals(actual2, "missed")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
unsupported
missed
```

第一例缺乏标注证据却给了答案。第二例有证据却没作答，两者应进入不同的错误清单。

## 参考资料

- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## 读后有感

把“回答了”但答案错误的样本放回表里。它会落到内容复核桶，说明是否回答和是否答对必须分别计数。

## 思考

用户能够从一次正确的拒答里获得什么下一步信息？
