---
title: "将离线向量导入拆成可复查的小批次"
description: "导入跑到一半断了，最好能叫出最后一批的名字。最后一个批次常常比其他批次短。用半开区间描述每批覆盖的记录，检查相邻边界是否衔接，并给每批保存实际成功条数。"
pubDate: "2026-09-27"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-27，实际撰写并上线于 2026-12-12。

五份文档，每批两份，导入日志应该出现三条记录。最后那批只有一份。把交接点写成下标区间，任务中断后便能从日志还原哪一份仍待处理。

## 运行实验

将示例保存为 `EmbeddingBatches.java`，用 JDK 17 执行 `java EmbeddingBatches.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingBatches {
  static List<String> batches(int rows, int size) {
    if (rows < 0 || size < 1) throw new IllegalArgumentException();
    var out = new ArrayList<String>();
    for (long i = 0; i < rows; i += size) out.add(i + ".." + Math.min(i + size, rows));
    return out;
  }

  public static void main(String[] args) {
    var actual1 = batches(5, 2);
    if (!Objects.equals(actual1, List.of("0..2", "2..4", "4..5")))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = batches(0, 2);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[0..2, 2..4, 4..5]
[]
```

区间左闭右开，最后一个 4..5 只含下标 4。空输入没有批次，因此也无需发一个空的导入请求。

## 批次成功了一半，续传从哪里开始

十条记录每四条提交一次。第二批写完编号 4 和 6 后连接断开，编号 5 还在等待。日志最后出现了 6，下一次从 7 开始会发生什么？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var committed = Set.of(0,1,2,3,4,6);
System.out.println(batches(10, 4));
var retry = new ArrayList<Integer>();
for (int row = 0; row < 10; row++) {
    if (!committed.contains(row)) retry.add(row);
}
System.out.println(retry);
System.out.println(batches(retry.size(), 3));
```

**新增输出**

```text
[0..4, 4..8, 8..10]
[5, 7, 8, 9]
[0..3, 3..4]
```

原始区间右端不包含在内。续传清单第一项正是会被最大编号跳过的 5。末行是对新清单的位置重新分批，第一批的三个位置实际映射到原编号 5、7、8。把位置当编号又会写错三行。

固定源文件版本，把写入回执和稳定主键一起保存。若存储只能返回整批状态，先验证按主键重复写入的效果，再决定能否安全地重放整批。

## 参考资料

- [在切换向量索引前核对主键覆盖](/zh/blog/java-embedding-index-cutover/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

假设第三批失败，只重放第三批。行号稳定依赖不可变输入文件，所以重试记录还需要文件版本。

## 思考

批次中间部分提交后，如何准确续传？
