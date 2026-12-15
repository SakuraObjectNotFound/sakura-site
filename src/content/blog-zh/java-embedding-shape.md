---
title: "在导入预计算向量时检查维度"
description: "向量少一格，趁它还没进库就数出来。新导入的数据混用了两套向量模型。检查每行长度，把错误行带上来源行号退回；零维也属于配置错误。"
pubDate: "2026-09-03"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-03，实际撰写并上线于 2026-12-12。

导入作业说每行有两个坐标。读到只有一个坐标的行时，补一个零能凑够宽度，却也替原始材料凭空选了一个方向。把行号留给负责重新导出的人。

## 运行实验

将示例保存为 `EmbeddingShape.java`，用 JDK 17 执行 `java EmbeddingShape.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingShape {
  static boolean shape(double[] row, int expected) {
    return expected > 0 && row.length == expected;
  }

  public static void main(String[] args) {
    var actual1 = shape(new double[] {1, 2}, 2);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = shape(new double[] {1}, 2);
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
true
false
```

宽度为二的行与清单匹配；单个坐标不能靠补零伪装成同一空间中的完整观测。

## 一批五行，保留原编号再隔离坏行

导入文件里夹了空行、两维旧向量和一条长度正确却带有无效值的记录。目标维度为三。若先丢掉空行再给剩余向量重新编号，修复文件时容易找错位置。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
double[][] file = {{1,2,3}, {}, {4,5}, {6,7,Double.NaN}, {8,9,0}};
for (int j = 0; j < file.length; j++) {
    double[] row = file[j];
    String status = !shape(row, 3) ? "width=" + row.length
        : Arrays.stream(row).allMatch(Double::isFinite) ? "ok" : "value";
    System.out.println((j + 1) + " " + status);
}
```

**新增输出**

```text
1 ok
2 width=0
3 width=2
4 value
5 ok
```

第二、三行在形状检查就停下。第四行恰好三维，还要逐项检查才会暴露问题。第五行的最后一个坐标是合法的零，不能和第三行缺失的坐标混为一谈。给第三行补零会抹掉这条诊断线索。

可独立更新的文档可以先写入合格行并生成隔离清单。若读者必须看到同一完整快照，先写暂存索引，修好坏行并核对覆盖率之后再切换。

## 参考资料

- [拦截会污染相似度排序的非有限数](/zh/blog/java-embedding-finite/)
- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

在同一批第三行混入错误长度。逐行隔离能够保住前两行，也要求提交日志准确标明哪些行已写入。

## 思考

批次混用维度时应整批拒绝还是隔离坏行？
